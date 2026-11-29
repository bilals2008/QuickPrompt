// Backup commands (see electron/preload.js `backupAPI` and `electron/backup.js`).
use chrono::Utc;
use serde_json::{json, Value};
use tauri::{AppHandle, Manager, State};
use tauri_plugin_dialog::DialogExt;

use crate::backup;
use crate::crypto::VaultCipher;
use crate::db::{self, DbState};
use crate::settings::SettingsStore;

const PASSPHRASE_KEY: &str = "backupPassphraseEncrypted";

#[tauri::command]
pub fn backup_create(app: AppHandle) -> Value {
    create_backup(&app)
}

/// The manual button and the scheduler share this path so retention, the
/// passphrase and `lastBackupTime` are handled exactly once.
pub fn create_backup(app: &AppHandle) -> Value {
    let db_state = app.state::<DbState>();
    let settings = app.state::<SettingsStore>();
    let cipher = app.state::<VaultCipher>();

    let backup_dir = settings
        .get("backupLocation", Some(Value::from("")))
        .as_str()
        .unwrap_or_default()
        .to_string();
    if backup_dir.is_empty() || !std::path::Path::new(&backup_dir).exists() {
        return json!({ "success": false, "reason": "backup-location-not-set" });
    }
    let Some(passphrase) = read_passphrase(&settings, &cipher) else {
        return json!({ "success": false, "reason": "passphrase-not-set" });
    };

    let Ok(db_dir) = db::data_dir(app) else {
        return json!({ "success": false, "reason": "data-dir-unavailable" });
    };
    let created = db_state.with_conn(|conn| {
        backup::create(
            conn,
            &db_dir,
            std::path::Path::new(&backup_dir),
            &passphrase,
        )
    });

    match created {
        Ok(path) => {
            let _ = settings.set("lastBackupTime", Value::from(backup::now_iso()));
            let keep = settings
                .get("backupRetention", Some(Value::from(10)))
                .as_u64()
                .unwrap_or(10) as usize;
            backup::cleanup_old(std::path::Path::new(&backup_dir), keep);
            json!({ "success": true, "path": path })
        }
        Err(err) => json!({ "success": false, "reason": err }),
    }
}

/// Poll the schedule once a minute. `autoBackup` and `backupSchedule` are
/// written by Settings but were never read before, so the toggle did nothing.
pub fn schedule_auto_backup(app: &AppHandle) {
    let app = app.clone();
    std::thread::spawn(move || loop {
        std::thread::sleep(std::time::Duration::from_secs(60));

        let enabled = app
            .state::<SettingsStore>()
            .get("autoBackup", Some(Value::Bool(false)))
            .as_bool()
            .unwrap_or(false);
        if !enabled {
            continue;
        }
        let schedule = app
            .state::<SettingsStore>()
            .get("backupSchedule", Some(Value::from("off")))
            .as_str()
            .unwrap_or("off")
            .to_string();
        let hours = match schedule.as_str() {
            "daily" => 24,
            "weekly" => 24 * 7,
            "monthly" => 24 * 30,
            _ => continue,
        };

        let last = app
            .state::<SettingsStore>()
            .get("lastBackupTime", Some(Value::from("")))
            .as_str()
            .unwrap_or_default()
            .to_string();
        let due = chrono::DateTime::parse_from_rfc3339(&last)
            .map(|at| Utc::now().signed_duration_since(at).num_hours() >= hours)
            .unwrap_or(true);

        if due {
            let _ = create_backup(&app);
        }
    });
}

#[tauri::command]
pub async fn backup_restore(
    app: AppHandle,
    db_state: State<'_, DbState>,
    file_path: String,
    passphrase: Option<String>,
) -> Result<Value, String> {
    let db_path = db::database_path(&app)?;
    // The live connection must be gone before its file is replaced.
    db_state.close();

    match backup::restore(
        std::path::Path::new(&file_path),
        passphrase.as_deref().unwrap_or(""),
        &db_path,
    ) {
        Ok(()) => {
            // Let the response reach the UI before the process is replaced.
            let handle = app.clone();
            std::thread::spawn(move || {
                std::thread::sleep(std::time::Duration::from_millis(150));
                handle.restart();
            });
            Ok(json!({ "success": true }))
        }
        Err(err) => Ok(json!({ "success": false, "reason": err })),
    }
}

#[tauri::command]
pub async fn backup_pick_file(app: AppHandle) -> Value {
    let picked = app
        .dialog()
        .file()
        .set_title("Select backup file")
        .add_filter("QuickPrompt Backup", &["qpbak"])
        .add_filter("All files", &["*"])
        .blocking_pick_file();

    match picked.and_then(|file| file.into_path().ok()) {
        Some(path) => json!({ "success": true, "path": path.to_string_lossy() }),
        None => json!({ "success": false }),
    }
}

#[tauri::command]
pub async fn backup_set_passphrase(
    settings: State<'_, SettingsStore>,
    cipher: State<'_, VaultCipher>,
    passphrase: Option<String>,
) -> Result<Value, String> {
    let Some(passphrase) = passphrase.filter(|value| !value.is_empty()) else {
        return Ok(json!({ "success": false, "reason": "invalid-passphrase" }));
    };
    if !cipher.is_available() {
        // Same answer Electron gives when safeStorage is missing: never write a
        // backup passphrase in the clear.
        return Ok(json!({ "success": false, "reason": "encryption-unavailable" }));
    }
    let (encoded, _) = cipher.encrypt(&passphrase)?;
    settings.set(PASSPHRASE_KEY, Value::from(format!("v1:{encoded}")))?;
    Ok(json!({ "success": true }))
}

#[tauri::command]
pub fn backup_has_passphrase(settings: State<'_, SettingsStore>) -> bool {
    settings.has_non_empty(PASSPHRASE_KEY)
}

/// Read and open the stored passphrase. The `v1:` / `b64:` prefix records how
/// the value was sealed, so a row written while encryption was unavailable
/// still opens.
fn read_passphrase(settings: &SettingsStore, cipher: &VaultCipher) -> Option<String> {
    let stored = settings
        .get(PASSPHRASE_KEY, Some(Value::from("")))
        .as_str()
        .unwrap_or_default()
        .to_string();
    if let Some(encoded) = stored.strip_prefix("v1:") {
        return cipher.decrypt(encoded, true).ok();
    }
    if let Some(encoded) = stored.strip_prefix("b64:") {
        return cipher.decrypt(encoded, false).ok();
    }
    None
}

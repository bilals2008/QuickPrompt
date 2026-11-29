import {
  buildSettingsSearchIndex,
  groupSettingsHits,
  searchSettings,
} from "@/lib/settings-search"

// One entry per row the settings window can show. `id` is the DOM anchor the
// result scrolls to; the row itself carries that id.
const ENTRIES = [
  {
    id: "setting-close-behavior",
    page: "general",
    title: "Close behavior",
    description: "Minimize to tray or quit the application",
    keywords: ["exit", "tray", "quit", "window", "close"],
  },
  {
    id: "setting-auto-copy",
    page: "general",
    title: "Auto-copy on click",
    description: "Copy prompt when clicked",
    keywords: ["clipboard", "copy", "click"],
  },
  {
    id: "setting-notifications",
    page: "general",
    title: "Notifications",
    description: "Show toast notifications",
    keywords: ["toast", "alerts", "messages"],
  },
  {
    id: "setting-always-on-top",
    page: "general",
    title: "Always on top",
    description: "Keep window above other apps",
    keywords: ["pin", "window", "overlay", "float"],
  },
  {
    id: "setting-start-minimized",
    page: "general",
    title: "Start minimized to tray",
    description: "App launches in the background without showing the window",
    keywords: ["startup", "background", "launch", "hidden"],
  },
  {
    id: "setting-minimize-to-tray",
    page: "general",
    title: "Minimize to tray",
    description: "Hide to the system tray instead of the taskbar when minimising",
    keywords: ["hide", "taskbar", "system tray"],
  },
  {
    id: "setting-default-view",
    page: "general",
    title: "Default view",
    description: "Grid or list on startup",
    keywords: ["grid", "list", "layout", "cards"],
  },
  {
    id: "setting-default-sort",
    page: "general",
    title: "Default sort order",
    description: "How prompts are sorted by default",
    keywords: ["recent", "used", "alphabetical", "drag", "order", "newest"],
  },
  {
    id: "setting-case-sensitive",
    page: "general",
    title: "Case-sensitive search",
    description: "Match exact case when searching prompts",
    keywords: ["exact", "case", "search", "capital"],
  },
  {
    id: "setting-tags-only",
    page: "general",
    title: "Search in tags only",
    description: "Only search within tags, not title or content",
    keywords: ["tags", "search", "filter"],
  },
  {
    id: "setting-window-size",
    page: "general",
    title: "Default window size",
    description: "Window size on app startup",
    keywords: ["width", "height", "preset", "small", "medium", "full"],
  },
  {
    id: "setting-reset-onboarding",
    page: "general",
    title: "Reset onboarding",
    description: "Show the welcome steps again next launch",
    keywords: ["welcome", "tutorial", "first run", "guide"],
  },
  {
    id: "setting-showTitle",
    page: "customization",
    title: "Show title",
    description: "Display the title at the top of each prompt card",
    keywords: ["cards", "visibility", "name"],
  },
  {
    id: "setting-showBody",
    page: "customization",
    title: "Show content",
    description: "Display the prompt body/content on each card",
    keywords: ["cards", "visibility", "body", "text"],
  },
  {
    id: "setting-showTags",
    page: "customization",
    title: "Show tags",
    description: "Display tag badges on prompt cards",
    keywords: ["cards", "visibility", "badges"],
  },
  {
    id: "setting-showStar",
    page: "customization",
    title: "Show favorite star",
    description: "Show the star button to mark prompts as favorite",
    keywords: ["cards", "favorite", "star"],
  },
  {
    id: "setting-showCopyButton",
    page: "customization",
    title: "Show copy button",
    description: "Display the inline copy button on each card",
    keywords: ["cards", "copy", "clipboard"],
  },
  {
    id: "setting-showTimestamp",
    page: "customization",
    title: "Show timestamp",
    description: "Show when each prompt was created",
    keywords: ["cards", "date", "time", "created"],
  },
  {
    id: "setting-card-density",
    page: "customization",
    title: "Card density",
    description: "How much spacing around card content",
    keywords: ["compact", "comfortable", "spacing", "cards"],
  },
  {
    id: "setting-folder-cards",
    page: "customization",
    title: "Folder prompt cards",
    description: "How prompts look inside a folder",
    keywords: ["folders", "rich", "compact", "cards"],
  },
  {
    id: "setting-max-lines",
    page: "customization",
    title: "Max lines in card",
    description: "Limit the prompt body text shown on cards",
    keywords: ["clamp", "truncate", "lines", "cards"],
  },
  {
    id: "setting-card-color",
    page: "customization",
    title: "Match card color to tag",
    description: "Card tint matches its first tag color instead of random",
    keywords: ["tint", "colour", "tags", "cards"],
  },
  {
    id: "setting-tag-input",
    page: "customization",
    title: "Show tag input",
    description: "Allow adding tags in the New/Edit prompt dialogs",
    keywords: ["tags", "dialog", "editor"],
  },
  {
    id: "setting-folder-appearance",
    page: "folders",
    title: "Custom icons & colors",
    description: "Use each folder's custom icon and color",
    keywords: ["icons", "colours", "appearance", "folders"],
  },
  {
    id: "setting-item-counts",
    page: "folders",
    title: "Show item counts",
    description: "Display a badge with the number of items in each folder",
    keywords: ["badge", "numbers", "folders"],
  },
  {
    id: "setting-confirm-delete",
    page: "folders",
    title: "Confirm before deleting",
    description: "Ask for confirmation before deleting a folder",
    keywords: ["safety", "prompt", "delete", "folders"],
  },
  {
    id: "setting-auto-backup",
    page: "backup",
    title: "Auto-backup",
    description: "Periodically save a copy of your prompts database",
    keywords: ["schedule", "automatic", "database", "save"],
  },
  {
    id: "setting-backup-schedule",
    page: "backup",
    title: "Backup frequency",
    description: "How often automatic backups are created",
    keywords: ["daily", "weekly", "monthly", "schedule", "interval"],
  },
  {
    id: "setting-backup-location",
    page: "backup",
    title: "Backup location",
    description: "Folder where backup files are stored",
    keywords: ["folder", "path", "directory", "storage"],
  },
  {
    id: "setting-retention",
    page: "backup",
    title: "Keep backups",
    description: "Maximum number of backup files to keep",
    keywords: ["retention", "cleanup", "count", "files"],
  },
  {
    id: "setting-backup-passphrase",
    page: "backup",
    title: "Backup passphrase",
    description: "Passphrase used to encrypt backup files",
    keywords: ["encryption", "password", "security", "key"],
  },
  {
    id: "setting-theme",
    page: "appearance",
    title: "Theme",
    description: "Choose the look of the application",
    keywords: ["dark", "light", "colour", "palette", "appearance"],
  },
  {
    id: "setting-auto-check",
    page: "updates",
    title: "Check for updates on startup",
    description: "Automatically check when app launches",
    keywords: ["version", "startup", "upgrade"],
  },
  {
    id: "setting-auto-download",
    page: "updates",
    title: "Auto-download updates",
    description: "Download updates automatically when available",
    keywords: ["version", "upgrade", "bandwidth"],
  },
  {
    id: "setting-check-updates",
    page: "updates",
    title: "Check for Updates",
    description: "Look for a newer release now",
    keywords: ["version", "now", "upgrade", "release"],
  },
  {
    id: "setting-about",
    page: "about",
    title: "About QuickPrompt",
    description: "Version, credits and links",
    keywords: ["version", "credits", "links", "developer"],
  },
]

const PAGE_LABELS = {
  general: "General",
  customization: "Customization",
  folders: "Folders",
  backup: "Backup",
  appearance: "Appearance",
  updates: "Updates",
  about: "About",
}

const PAGE_ORDER = Object.keys(PAGE_LABELS)
const INDEX = buildSettingsSearchIndex(ENTRIES, PAGE_LABELS)

export function searchSettingsCatalog(query) {
  return searchSettings(query, INDEX)
}

export function groupSettingsCatalogHits(hits) {
  return groupSettingsHits(hits, PAGE_LABELS, PAGE_ORDER)
}

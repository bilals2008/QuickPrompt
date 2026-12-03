import {
  IconArchive,
  IconBug,
  IconCopy,
  IconDeviceDesktop,
  IconDownload,
  IconFolderCog,
  IconFolderOpen,
  IconFolderPlus,
  IconHistory,
  IconKey,
  IconLayoutGrid,
  IconPalette,
  IconPin,
  IconSearch,
  IconShieldLock,
  IconSparkles,
  IconSun,
} from "@tabler/icons-react"

export const GITHUB_RELEASES_URL = "https://github.com/bilals2008/QuickPrompt/releases"

export const SECTION_META = {
  added: { label: "New", dot: "bg-emerald-500" },
  improved: { label: "Improved", dot: "bg-sky-500" },
  fixed: { label: "Fixed", dot: "bg-amber-500" },
  removed: { label: "Removed", dot: "bg-rose-500" },
}

export const CHANGELOG = [
  {
    version: "3.1.1",
    date: "2026-12-03",
    title: "Better credentials",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconSearch, title: "Find credentials faster", desc: "Search by username, key ID, expiry, website or tag" },
          { icon: IconCopy, title: "Copy more details", desc: "Copy a username, key ID or cardholder from the item menu" },
          { icon: IconSparkles, title: "Generate strong secrets", desc: "Create a random password or token while saving a credential" },
          { icon: IconFolderCog, title: "Credential settings", desc: "Choose whether values can be shown and when copies are cleared" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconKey, title: "Copying credentials", desc: "Copies now go through the system clipboard and report real failures" },
          { icon: IconShieldLock, title: "Copy feedback", desc: "QuickPrompt only says Copied when the clipboard has the value" },
        ],
      },
    ],
  },
  {
    version: "3.1.0",
    date: "2026-11-30",
    title: "Faster to find, nicer to use",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconCopy, title: "Prompt templates", desc: "Fill {{variables}} before copying a prompt" },
          { icon: IconSearch, title: "Search every setting", desc: "One field finds any option and jumps straight to it" },
          { icon: IconFolderOpen, title: "Searchable folder pickers", desc: "Filter folders in prompts, vault and move dialogs" },
          { icon: IconPalette, title: "Six new themes", desc: "Porcelain, Obsidian, Pine, Harbor, Vesper and Vercel" },
          { icon: IconLayoutGrid, title: "Sort & filter in Collections", desc: "One menu for name, date, size and favorites" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconArchive, title: "Auto-backup works", desc: "Daily, weekly or monthly backups run on their own" },
          { icon: IconHistory, title: "Usage-based sorting", desc: "Recently used and most used prompts" },
          { icon: IconSparkles, title: "Smoother navigation", desc: "Page transitions and loading cards when you return home" },
          { icon: IconPin, title: "Folder details", desc: "Right-click a folder for quick actions, and see its size" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconBug, title: "Vault clipboard", desc: "Copied secrets are wiped after a minute" },
          { icon: IconDeviceDesktop, title: "Mini Vault shortcut", desc: "Ctrl+Alt+L now works while the window is hidden" },
        ],
      },
    ],
  },
  {
    version: "3.0.1",
    date: "2026-11-22",
    title: "Folder cards, your way",
    sections: [
      {
        type: "improved",
        items: [
          { icon: IconLayoutGrid, title: "Rich cards in folders", desc: "Use the home-style cards inside folders, toggle in Settings" },
          { icon: IconDeviceDesktop, title: "Cleaner cards", desc: "No folder name on cards already inside that folder" },
        ],
      },
    ],
  },
  {
    version: "3.0.0",
    date: "2026-11-22",
    title: "Brand new engine, same QuickPrompt",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconSparkles, title: "Lighter app", desc: "Faster startup, smaller installer, less memory" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconDeviceDesktop, title: "Same data", desc: "Your prompts, folders and vault open unchanged" },
          { icon: IconDownload, title: "Automatic updates", desc: "Updates now check and download through GitHub releases" },
        ],
      },
    ],
  },
  {
    version: "2.6.0",
    date: "2026-11-13",
    title: "Folder icons on your terms",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconFolderPlus, title: "New prompt in a folder", desc: "Create or attach prompts from the same + menu" },
          { icon: IconPalette, title: "Your own folder image", desc: "Upload any picture as the folder icon" },
          { icon: IconSparkles, title: "Centre icon pack", desc: "80+ icons with colour, size and position controls" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconLayoutGrid, title: "Collapsible sections", desc: "Icon, centre icon, colour and size fold away" },
          { icon: IconDeviceDesktop, title: "Stays in the taskbar", desc: "Minimising no longer makes the app disappear" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconBug, title: "Clean shutdown", desc: "The database closes before the app quits" },
        ],
      },
    ],
  },
  {
    version: "2.5.0",
    date: "2026-09-20",
    title: "Two new themes, a cleaner picker",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconSun, title: "Ayu Dark theme", desc: "Deep blue-black with a warm gold accent" },
          { icon: IconPalette, title: "Ayu Light theme", desc: "A clean daytime look with an orange accent" },
        ],
      },
      {
        type: "removed",
        items: [
          { icon: IconPalette, title: "Trimmed theme list", desc: "Noir, Volt Blue and Ember are gone" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconBug, title: "Theme fallback", desc: "A missing theme now falls back to Volt" },
        ],
      },
    ],
  },
  {
    version: "2.4.1",
    date: "2026-09-19",
    title: "Improvements and bug fixes",
    sections: [
      {
        type: "fixed",
        items: [
          { icon: IconDownload, title: "macOS download", desc: "The macOS installer is back on the releases page" },
          { icon: IconBug, title: "Stability fixes", desc: "Small fixes and polish across the app" },
        ],
      },
    ],
  },
  {
    version: "2.4.0",
    date: "2026-09-19",
    title: "What's New dialog and silent updates",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconSparkles, title: "What's New", desc: "Release highlights after every update" },
          { icon: IconHistory, title: "Skipped releases", desc: "Catch up on versions you missed" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconDownload, title: "Silent Windows updates", desc: "No setup wizard on every update" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconBug, title: "Dialog backdrop", desc: "Overlays now dim the background correctly" },
        ],
      },
    ],
  },
  {
    version: "2.3.0",
    date: "2026-09-15",
    title: "Backup, restore and folder polish",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconArchive, title: "Backup & Restore", desc: "Export and import everything with encryption" },
          { icon: IconFolderCog, title: "Custom folder icons", desc: "Upload your own icon for any folder" },
          { icon: IconSearch, title: "Animated search bar", desc: "Smooth expand and collapse with a clear button" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconPalette, title: "Folder appearance", desc: "Control folder size and tooltips" },
        ],
      },
    ],
  },
  {
    version: "2.2.0",
    date: "2026-09-15",
    title: "Splash screen and vault views",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconSparkles, title: "Splash screen", desc: "Animated loading indicator on startup" },
          { icon: IconLayoutGrid, title: "Vault grid & accordion views", desc: "Switch layouts and sort items your way" },
          { icon: IconSun, title: "Ember theme", desc: "A soft warm amber tint" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconDeviceDesktop, title: "Update download progress", desc: "Speed, size and time remaining" },
        ],
      },
    ],
  },
  {
    version: "2.1.0",
    date: "2026-09-13",
    title: "New themes and a faster workflow",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconSun, title: "Noir theme", desc: "Dark and moody styling" },
          { icon: IconCopy, title: "Double-click to preview", desc: "Read any prompt in a dialog" },
          { icon: IconFolderOpen, title: "Bulk move to folders", desc: "Select many items and move them at once" },
        ],
      },
      {
        type: "improved",
        items: [
          { icon: IconPalette, title: "Volt is now the default theme", desc: "A fresher look out of the box" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconBug, title: "Dropdown menus", desc: "No longer close prematurely" },
        ],
      },
    ],
  },
  {
    version: "2.0.0",
    date: "2026-09-13",
    title: "Folders and collections",
    sections: [
      {
        type: "added",
        items: [
          { icon: IconFolderOpen, title: "Full folder system", desc: "Organize prompts and vault items" },
          { icon: IconPalette, title: "Folder colors", desc: "Style folders with your own color" },
          { icon: IconPin, title: "Vault attachments & URLs", desc: "Attach files and save links" },
        ],
      },
      {
        type: "fixed",
        items: [
          { icon: IconBug, title: "Folder name truncation", desc: "Long names no longer overflow" },
        ],
      },
    ],
  },
]

export function parseVersion(version) {
  return String(version ?? "")
    .split("-")[0]
    .split(".")
    .map((part) => Number.parseInt(part, 10) || 0)
}

export function compareVersions(a, b) {
  const left = parseVersion(a)
  const right = parseVersion(b)
  for (let i = 0; i < 3; i += 1) {
    const diff = (left[i] ?? 0) - (right[i] ?? 0)
    if (diff !== 0) return diff > 0 ? 1 : -1
  }
  return 0
}

export function getShippedEntries(currentVersion) {
  if (!currentVersion) return []
  return CHANGELOG.filter((entry) => compareVersions(entry.version, currentVersion) <= 0)
}

export function getEntriesForInstall({ lastSeenVersion, currentVersion }) {
  const shipped = getShippedEntries(currentVersion)
  if (shipped.length === 0) return { mode: "fresh", entries: [] }
  if (!lastSeenVersion) return { mode: "fresh", entries: shipped.slice(0, 1) }

  const missed = shipped.filter((entry) => compareVersions(entry.version, lastSeenVersion) > 0)
  if (missed.length === 0) return { mode: "update", entries: [] }
  return { mode: "update", entries: missed }
}

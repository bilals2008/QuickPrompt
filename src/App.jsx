import { useState, useEffect, useRef } from "react"
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import { IconSettings, IconHome2, IconArrowsTransferUpDown, IconShieldLock, IconCommand } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { SpotlightSearch } from "@/features/spotlight-search/SpotlightSearch"
import { CommandPalette } from "@/features/command-palette/CommandPalette"
import { TemplateFillDialog } from "@/components/template-fill-dialog"
import { WhatsNewProvider } from "@/features/whats-new/WhatsNewProvider"
import { toast } from "sonner"
import { api } from "@/lib/api"

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarVisible, setSidebarVisible] = useState(true)
  const containerRef = useRef(null)
  const [appVersion, setAppVersion] = useState(null)

  useEffect(() => {
    api.app?.getAppVersion?.().then(setAppVersion)
  }, [])

  useEffect(() => {
    api.settings?.get("onboardingComplete", false).then((complete) => {
      if (!complete) {
        navigate("/onboarding")
      }
    })
  }, [navigate])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setSidebarVisible(entry.contentRect.width > 640)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!api.app?.onNavigate) return
    const unsubscribe = api.app.onNavigate((route) => {
      if (typeof route === "string" && route.startsWith("/")) {
        navigate(route)
      }
    })
    return unsubscribe
  }, [navigate])

  useEffect(() => {
    const unsubscribe = api.update?.onEvent((event) => {
      if (event.status === "downloaded") {
        toast.success(`Update v${event.version} ready to install`, {
          action: {
            label: "Restart",
            onClick: () => api.update?.installUpdate(),
          },
        })
      }
    })
    return () => unsubscribe?.()
  }, [])

  return (
    <TooltipProvider delayDuration={300}>
      <WhatsNewProvider currentVersion={appVersion}>
        <SpotlightSearch />
        <CommandPalette />
        <TemplateFillDialog />
        <div ref={containerRef} className="flex h-screen w-full bg-background overflow-hidden">
          {sidebarVisible && (
            <nav className="flex flex-col items-center gap-3 py-4 px-2 border-r border-border/30 bg-sidebar w-14 shrink-0">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/"
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer",
                      location.pathname === "/"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    )}
                  >
                    <IconHome2 size={18} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={12}>Home</TooltipContent>
              </Tooltip>
              <div className="flex-1" />
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => window.dispatchEvent(new Event("qp:open-command-palette"))}
                    className="flex w-9 h-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
                    aria-label="Command palette"
                  >
                    <IconCommand size={18} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={12}>
                  Command palette (Ctrl+Shift+K)
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/vault"
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer",
                      location.pathname === "/vault"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    )}
                  >
                    <IconShieldLock size={18} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={12}>Vault</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/import-export"
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer",
                      location.pathname === "/import-export"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    )}
                  >
                    <IconArrowsTransferUpDown size={18} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={12}>Import / Export</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/settings"
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer",
                      location.pathname === "/settings"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    )}
                  >
                    <IconSettings size={18} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={12}>Settings</TooltipContent>
              </Tooltip>
            </nav>
          )}
          <main className="flex-1 flex flex-col overflow-hidden min-w-0">
            <div
              key={location.pathname}
              className="page-enter flex min-h-0 flex-1 flex-col overflow-hidden"
            >
              <Outlet context={{ sidebarVisible }} />
            </div>
          </main>
          <Toaster />
        </div>
      </WhatsNewProvider>
    </TooltipProvider>
  )
}
export default App

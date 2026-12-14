import { useState } from "react"
import { Outlet } from "react-router-dom"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { BusinessPortalProvider } from "../context/BusinessPortalContext"
import { BusinessSidebar } from "./BusinessSidebar"
import { BusinessTopbar } from "./BusinessTopbar"

export function BusinessLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <BusinessPortalProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#F7F8FC]">
        {/* Desktop Sidebar */}
        <div className="hidden h-full shrink-0 lg:block">
          <BusinessSidebar />
        </div>

        {/* Mobile Drawer */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-[250px] p-0">
            <SheetTitle className="sr-only">Business portal menu</SheetTitle>
            <BusinessSidebar onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>

        {/* Main content */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <BusinessTopbar onOpenMobileMenu={() => setMobileOpen(true)} />
          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1360px] pb-10">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </BusinessPortalProvider>
  )
}

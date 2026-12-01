"use client"
import Link from "next/link"
import { Dialog } from "@base-ui/react/dialog"
import { useState } from "react"
import { MOBILE_MENU_LINKS } from "@/data/mobile"
import { Menu, X } from "lucide-react"

export function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="inline-flex size-11 items-center justify-center rounded-lg text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:hidden"
      >
        <Menu aria-hidden="true" className="size-7" />
      </Dialog.Trigger>

      <Dialog.Portal>
        {/* z-90: above your header */}
        <Dialog.Backdrop className="fixed inset-0 z-90 bg-black/40 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />

        {/* z-100: above the backdrop */}
        <Dialog.Popup className="fixed inset-y-0 right-0 z-100 flex w-[85vw] max-w-sm flex-col gap-6 overflow-y-auto bg-white p-6 shadow-xl transition-transform duration-200 ease-out data-ending-style:translate-x-full data-starting-style:translate-x-full">
          
          {/* Close button pinned to the top-right corner */}
          <div className="inline-flex p-2">
           <Dialog.Close
            aria-label="Close menu"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-blue-600" >

            
            <X aria-hidden="true" className="size-6" width={30}height={25} />
          </Dialog.Close>

          {/* pr-12 so the title never runs under the X */}
          <Dialog.Title className="pr-12 text-lg font-semibold text-neutral-900">
            Menue
          </Dialog.Title>

          </div>
       

          <nav aria-label="Main">
            <ul className="flex flex-col gap-1">
              {MOBILE_MENU_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="#plan"
            onClick={() => setOpen(false)}
            className="mt-auto flex min-h-14 items-center justify-center rounded-xl bg-blue-600 px-6 text-lg font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Plan my trip
          </Link>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
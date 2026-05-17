"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/i18n/navigation";
import { LanguageToggle } from "./LanguageToggle";

interface NavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  links: NavLink[];
  bookLabel: string;
}

export function MobileNav({ links, bookLabel }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72 bg-brand-paper">
        <nav className="flex flex-col gap-1 mt-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 px-2 text-lg font-medium text-brand-ink hover:text-brand-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex items-center gap-3 px-2">
          <LanguageToggle />
          <Button asChild size="sm" className="rounded-full bg-brand-ink text-white hover:bg-brand-ink/90 flex-1">
            <Link href="/contact" onClick={() => setOpen(false)}>
              {bookLabel}
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

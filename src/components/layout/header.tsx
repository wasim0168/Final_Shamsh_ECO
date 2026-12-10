"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowRight, Menu, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const headerLinks = [
  { title: "Home", href: "/" },
  { title: "Our Services", href: "/services" },
  { title: "Facilities", href: "/facilities" },
  { title: "Process", href: "/process" },
  { title: "About", href: "/about" },
  { title: "Partner", href: "/partner" },
  { title: "Contact", href: "/contactUs" },
];

const WHATSAPP = "https://wa.me/916261196163";

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed top-0 z-50 w-full px-3 pt-1">
      <nav
        className={`mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-full border border-white/30 py-2 pl-4 pr-3 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ${
          scrolled
            ? "bg-white/60 shadow-2xl shadow-black/15"
            : "bg-black/30 shadow-lg shadow-black/10"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="rounded-2xl bg-black px-2 py-1">
          <Image
            src="/logo_shamsh.avif"
            alt="SHAMSH Eco Recycling"
            width={160}
            height={56}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {headerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive(item.href)
                  ? "bg-white/90 text-green-800 shadow"
                  : scrolled
                    ? "text-gray-900 hover:bg-white/70"
                    : "text-white hover:bg-white/20"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </div>

        {/* Desktop Button */}
        <Button
          asChild
          className="group hidden rounded-full bg-gradient-to-r from-green-500 to-teal-600 px-6 font-bold text-white shadow-lg shadow-green-600/40 hover:from-green-600 hover:to-teal-700 lg:inline-flex"
        >
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            Get Quote
            <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </Button>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className="rounded-full border border-white/30 bg-white/70 text-green-900 backdrop-blur lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="border-white/30 bg-white/60 backdrop-blur-2xl"
          >
            <SheetHeader>
              <SheetTitle>
                <Image
                  src="/logo_shamsh.avif"
                  alt="SHAMSH Eco Recycling"
                  width={160}
                  height={56}
                  className="h-14 w-auto object-contain bg-black rounded"
                />
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col gap-2 px-5">
              {headerLinks.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-xl px-4 py-3 font-semibold ${
                      isActive(item.href)
                        ? "bg-green-600 text-white"
                        : "text-gray-800 hover:bg-white/80"
                    }`}
                  >
                    {item.title}
                  </Link>
                </SheetClose>
              ))}

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-green-600 py-3 font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                Get Quote
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Header;
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brandName, navCta, navLinks } from "@/data/navbar";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    // White on the home page, green on every other page
    const isHome = pathname === "/";

    const theme = isHome
        ? {
            header: "bg-white text-[#12332E] border-b border-[#e3e8e0]",
            panelBorder: "border-[#e3e8e0]",
            activeMobile: "text-[#8a5a00]",
        }
        : {
            header: "bg-[#12332E] text-[#F2F5F0]",
            panelBorder: "border-white/10",
            activeMobile: "text-[#E8A91D]",
        };

    const linkClass = (href: string) =>
        `font-medium underline-offset-8 transition-colors hover:underline hover:decoration-[#E8A91D] hover:decoration-2 ${pathname === href ? "underline decoration-[#E8A91D] decoration-2" : ""
        }`;

    return (
        <header className={`sticky top-0 z-50 transition-colors duration-300 ${theme.header}`}>
            <nav
                className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
                aria-label="Main"
            >
                <Link
                    href="/"
                    className="font-serif text-2xl"
                    onClick={() => setOpen(false)}
                >
                    {brandName}
                </Link>

                {/* Desktop */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={linkClass(link.href)}
                                aria-current={pathname === link.href ? "page" : undefined}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link
                            href={navCta.href}
                            className="rounded-sm bg-[#E8A91D] px-5 py-2 font-semibold text-[#12332E] transition hover:brightness-110"
                        >
                            {navCta.label}
                        </Link>
                    </li>
                </ul>

                {/* Mobile toggle */}
                <button
                    type="button"
                    className="p-2 md:hidden"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? "Close menu" : "Open menu"}
                >
                    <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        {open ? (
                            <path d="M6 6l12 12M18 6L6 18" />
                        ) : (
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile panel */}
            {open && (
                <ul
                    id="mobile-menu"
                    className={`flex flex-col gap-1 border-t px-5 pb-5 pt-3 md:hidden ${theme.panelBorder}`}
                >
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                aria-current={pathname === link.href ? "page" : undefined}
                                className={`block py-3 text-lg ${pathname === link.href ? theme.activeMobile : ""
                                    }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li className="pt-2">
                        <Link
                            href={navCta.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-sm bg-[#E8A91D] px-5 py-3 text-center font-semibold text-[#12332E]"
                        >
                            {navCta.label}
                        </Link>
                    </li>
                </ul>
            )}
        </header>
    );
}
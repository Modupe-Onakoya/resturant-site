

export type NavLink = {
    label: string;
    href: string;
};

export const brandName = "Ember & Salt";

export const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Reserve", href: "/reserve" },
];

export const navCta: NavLink = {
    label: "Book a table",
    href: "/reserve",
};
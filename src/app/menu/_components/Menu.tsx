
import type { Metadata } from "next";
import MenuTabs from "./MenuTabs";
import ReserveCTA from "./Reserve";
import { container } from "@/lib/styles";

export const metadata: Metadata = {
    title: "Menu | Ember & Salt",
    description: "Smoked, charred and made to be shared. Our seasonal wood-fire menu.",
};

export default function Menu() {
    return (
        <>
            <section className="bg-white pb-12 pt-16 text-center md:pt-24">
                <div className={container}>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-[#8a5a00]">
                        Seasonal ingredients. Elemental cooking.
                    </p>
                    <h1 className="font-serif text-6xl leading-[1.02] text-[#12332E] md:text-7xl">
                        A taste of the fire.
                    </h1>
                    <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#4a5c55]">
                        Smoked slowly. Charred just right. Made to be shared.
                        <br className="hidden md:block" /> Our menu follows the season, and the fire.
                    </p>
                </div>
            </section>

            <section className="bg-white pb-20 md:pb-28">
                <div className={container}>
                    <MenuTabs />
                </div>
            </section>

            <ReserveCTA />
        </>
    );
}
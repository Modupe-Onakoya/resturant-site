"use client"; // needs useState for the active tab

import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { menu } from "@/data/menu";
import { photos } from "@/data/site";

const categories = Object.keys(menu);

export default function MenuTabs() {
    const [category, setCategory] = useState(categories[0]);
    const dishes = menu[category];
    const image =
        category === "Starters" || category === "Desserts" ? photos.bread : photos.fire;

    return (
        <div className="mx-auto max-w-[860px]">
            {/* Tabs */}
            <div
                role="tablist"
                aria-label="Menu categories"
                className="grid grid-cols-2 border-b border-[#dfe5dc] sm:grid-cols-4"
            >
                {categories.map((item) => {
                    const active = category === item;
                    return (
                        <button
                            key={item}
                            id={`tab-${item}`}
                            role="tab"
                            type="button"
                            aria-selected={active}
                            aria-controls="menu-items"
                            onClick={() => setCategory(item)}
                            className={`min-h-14 border-b-2 px-2 text-sm font-semibold uppercase tracking-[1.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a7791f] ${active
                                    ? "border-[#E8A91D] text-[#12332E]"
                                    : "border-transparent text-[#6b7c75] hover:text-[#12332E]"
                                }`}
                        >
                            {item}
                        </button>
                    );
                })}
            </div>

            {/* Dishes */}
            <div id="menu-items" role="tabpanel" aria-labelledby={`tab-${category}`}>
                {dishes.map((dish) => (
                    <article
                        key={dish.name}
                        className="flex justify-between gap-5 border-b border-[#e3e8e0] py-7"
                    >
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="font-serif text-2xl text-[#12332E] md:text-[28px]">
                                    {dish.name}
                                </h2>
                                {dish.tag && (
                                    <span className="rounded-sm border border-[#c9d4c1] bg-[#f4f7f2] px-2 py-0.5 text-xs font-medium text-[#3f5a35]">
                                        {dish.tag}
                                    </span>
                                )}
                            </div>
                            <p className="mt-2 max-w-xl text-sm leading-7 text-[#4a5c55]">
                                {dish.description}
                            </p>
                        </div>
                        <span className="h-fit shrink-0 rounded-sm bg-[#12332E] px-2.5 py-1.5 text-base font-semibold text-[#E8A91D]">
                            £{dish.price}
                        </span>
                    </article>
                ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-[#6b7c75]">
                Please tell us about any allergies or dietary requirements. Our kitchen handles all
                major allergens. A discretionary 12.5% service charge is added to your bill.
            </p>

            <Photo
                src={image}
                alt="A closer look at our seasonal wood-fire cooking"
                className="mt-10 h-56 w-full rounded-[3px] object-[center_60%] md:h-72"
            />
        </div>
    );
}
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { button, container } from "@/lib/styles";

export default function ReserveCTA() {
    return (
        <section className="border-t border-[#e3e8e0] bg-[#F2F5F0] py-16">
            <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
                <div>
                    <h2 className="font-serif text-4xl text-[#12332E] md:text-5xl">
                        There’s a place by the fire.
                    </h2>
                    <p className="mt-3 text-base text-[#4a5c55]">
                        Good food, good company. We’ll take care of the rest.
                    </p>
                </div>
                <Link href="/reserve" className={button}>
                    Reserve a table <Icon name="arrow" />
                </Link>
            </div>
        </section>
    );
}
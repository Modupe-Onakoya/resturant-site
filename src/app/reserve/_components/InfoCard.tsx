import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Eyebrow from "@/components/ui/Eyebrow";
import Hours from "@/app/reserve/_components/ui/Hours";
import { contact } from "@/data/site";

export default function InfoCard() {
    return (
        <aside className="min-w-0 rounded-[4px] border border-[#e3e8e0] bg-[#F2F5F0] p-6 md:p-8">
            <Eyebrow>Find us by the fire</Eyebrow>
            <h2 className="mb-5 font-serif text-3xl text-[#12332E]">Opening hours</h2>
            <div className="text-[#12332E]">
                <Hours />
            </div>

            <div className="my-7 border-t border-[#d3dbcf]" />

            <h3 className="mb-3 font-serif text-2xl text-[#12332E]">Our little corner of London</h3>
            <p className="text-sm leading-7 text-[#4a5c55]">{contact.address}</p>
            <Link
                href={contact.phoneHref}
                className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-[#12332E] underline decoration-[#E8A91D] decoration-2 underline-offset-4 focus-visible:ring-2 focus-visible:ring-[#a36d00]"
            >
                {contact.phone}
            </Link>

            {/* Simple map placeholder that links to Google Maps */}
            <Link
                href="https://www.google.com/maps/search/?api=1&query=Redchurch+Street+London"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Redchurch Street in Google Maps"
                className="relative mt-5 flex h-44 items-center justify-center overflow-hidden rounded-sm border border-[#cbd3c4] bg-[#dbe2d3] focus-visible:ring-2 focus-visible:ring-[#a36d00]"
            >
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M-20 40 420 150M90-20l70 240M270-20l-40 240M0 180 400 20" stroke="#f6f7ef" strokeWidth="17" />
                    <path d="m0 100 400 45" stroke="#bac9b5" strokeWidth="4" />
                </svg>
                <span className="relative flex flex-col items-center gap-2 rounded-sm bg-[#12332E] px-4 py-3 text-white">
                    <Icon name="pin" className="text-[#E8A91D]" />
                    <span className="text-xs">Ember & Salt · View map</span>
                </span>
            </Link>

            <p className="mt-6 border-t border-[#d3dbcf] pt-5 text-sm leading-7 text-[#12332E]">
                Parties of 8 or more, please call us.
            </p>
        </aside>
    );
}
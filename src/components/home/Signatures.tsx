import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Eyebrow from "@/components/ui/Eyebrow";
import { container } from "@/lib/styles";
import { signatures } from "@/data/home";

export default function Signatures() {
  return (
    <section className="border-t border-[#e3e8e0] bg-white py-20 md:py-28">
      <div className={container}>
        {/* Section heading + link */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Worth coming hungry for</Eyebrow>
            <h2 className="font-serif text-4xl leading-[1.1] text-[#12332E] md:text-5xl">
              From our fire to your table.
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex min-h-11 items-center gap-4 border-b-2 border-[#E8A91D] text-sm font-semibold text-[#12332E] transition-colors hover:text-[#8a5a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9c6a09] focus-visible:ring-offset-4"
          >
            Explore the menu <Icon name="arrow" />
          </Link>
        </div>

        {/* 3 dish cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {signatures.map((dish) => (
            <article
              key={dish.name}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[4px] border border-[#e3e8e0] bg-white transition-shadow duration-300 hover:shadow-[0_24px_40px_-24px_rgba(18,51,46,0.35)]"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <Photo
                  src={dish.image}
                  alt={dish.alt}
                  className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text */}
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-3 text-xs font-semibold tracking-[2px] text-[#8a5a00]">
                  {dish.label}
                </p>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl leading-tight text-[#12332E]">
                    {dish.name}
                  </h3>
                  <span className="shrink-0 rounded-sm bg-[#12332E] px-2.5 py-1 text-sm font-semibold text-[#E8A91D]">
                    £{dish.price}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[#4a5c55]">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
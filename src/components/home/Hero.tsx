import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Eyebrow from "@/components/ui/Eyebrow";
import { button, outline, container } from "@/lib/styles";
import { photos } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[610px] items-center bg-[#17251d] text-white md:min-h-[650px] lg:min-h-[690px]">
      {/* Background image + dark overlay so the text is readable */}
      <Photo src={photos.hero} alt="Wood-fired steak, charred vegetables and the glow of an open fire" className="absolute inset-0 -z-20 h-full w-full object-[63%_center]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081a16]/90 via-[#081a16]/60 to-black/15" />

      <div className={`${container} py-20`}>
        <Eyebrow light>Honest ingredients. Open flame.</Eyebrow>
        <h1 className="max-w-2xl font-serif text-[76px] leading-[0.98] tracking-[-2px] md:text-[108px] lg:text-[124px]">
          Cooked<br />over fire<span className="text-[#E8A91D]">.</span>
        </h1>
        <p className="mt-7 max-w-[355px] text-base leading-7 text-[#eef0e8]">
          Wood-fire kitchen. Open Tuesday to Sunday for dinner.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/reserve" className={button}>Book a table <Icon name="arrow" /></Link>
          <Link href="/menu" className={outline}>See the menu</Link>
        </div>
        <p className="mt-14 flex items-center gap-2 text-xs font-medium tracking-[1.5px] text-[#eef0e8]">
          <Icon name="pin" className="h-4 w-4 text-[#E8A91D]" /> ROOTED IN HACKNEY, LONDON
        </p>
      </div>

      <span className="absolute bottom-8 right-10 hidden text-xs uppercase tracking-[3px] text-[#eef0e8] md:block">
        Smoke. Season. Share.
      </span>
    </section>
  );
}

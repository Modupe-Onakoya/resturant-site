import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Eyebrow from "@/components/ui/Eyebrow";
import { container } from "@/lib/styles";
import { photos } from "@/data/site";

export default function About() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className={`${container} grid items-center gap-12 md:grid-cols-2 md:gap-20`}>
        {/* Text column */}
        <div className="max-w-md">
          <Eyebrow>About us</Eyebrow>
          <h2 className="font-serif text-4xl leading-[1.12] text-[#12332E] md:text-5xl">
            A little smoke.<br />A lot of soul.
          </h2>
          <p className="mt-6 text-base leading-8 text-[#4a5c55]">
            We believe the best things take a little time. A slowly tended fire. Bread rising before dawn. A meal shared with the people you love. At Ember & Salt, we cook seasonal ingredients over British oak — letting flame, smoke and a pinch of salt do the talking.
          </p>
          <Link
            href="/menu"
            className="mt-8 inline-flex min-h-11 items-center gap-5 border-b-2 border-[#E8A91D] text-sm font-semibold text-[#12332E] transition-colors hover:text-[#8a5a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a36d00] focus-visible:ring-offset-4"
          >
            Discover what’s cooking <Icon name="arrow" />
          </Link>
        </div>

        {/* Image column with round badge */}
        <div className="relative">
          <Photo
            src={photos.fire}
            alt="Slow-roasted meat prepared for sharing at the table"
            className="h-[340px] w-full rounded-[3px] shadow-[0_20px_40px_-20px_rgba(18,51,46,0.35)] md:h-[420px]"
          />
          <div className="absolute -bottom-6 right-5 flex h-24 w-24 rotate-[-7deg] flex-col items-center justify-center rounded-full border-2 border-white bg-[#12332E] text-[#E8A91D] shadow-lg">
            <Icon name="fire" className="h-7 w-7" />
            <span className="mt-1 text-xs uppercase tracking-widest">Fire first.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
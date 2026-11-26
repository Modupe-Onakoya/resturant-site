import Link from "next/link";
import { container } from "@/lib/styles";
import { contact } from "@/data/site";

// Saffron strip: tagline, hours summary, address and phone
export default function InfoStrip() {
  return (
    <section className="bg-[#E8A91D] py-9">
      <div className={`${container} grid gap-7 md:grid-cols-3`}>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px]">Make an evening of it</p>
          <p className="font-serif text-2xl">Come hungry. Stay a while.</p>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold">Dinner, Tuesday to Sunday</p>
          <p>Tue–Thu 17–22 · Fri–Sat 17–23 · Sun 16–21</p>
        </div>
        <div className="text-sm leading-7">
          <p>{contact.address}</p>
          <Link href={contact.phoneHref} className="inline-flex min-h-11 items-center underline underline-offset-4">
            {contact.phone}
          </Link>
        </div>
      </div>
    </section>
  );
}

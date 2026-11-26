import Eyebrow from "@/components/ui/Eyebrow";
import { container } from "@/lib/styles";
import ReserveForm from "./ReserveForm";
import InfoCard from "./InfoCard";

export default function Reserve() {
    return (
        <>
            <section className="bg-white pb-12 pt-16 md:pt-24">
                <div className={container}>
                    <Eyebrow>A seat at our table</Eyebrow>
                    <h1 className="font-serif text-6xl leading-[1.02] text-[#12332E] md:text-7xl">
                        Make yourself at home.
                    </h1>
                    <p className="mt-5 max-w-xl text-base leading-7 text-[#4a5c55]">
                        A dinner for two, a catch-up with friends, a reason to celebrate.
                        <br className="hidden md:block" /> Whatever brings you here, we’ll keep the fire going.
                    </p>
                </div>
            </section>

            <section className="bg-white pb-20 md:pb-28">
                <div className={`${container} grid items-start gap-12 md:grid-cols-[1.3fr_1fr] lg:gap-20`}>
                    <ReserveForm />
                    <InfoCard />
                </div>
            </section>
        </>
    );
}
import { hours } from "@/data/site";

export default function Hours() {
    return (
        <div className="space-y-2 text-sm leading-6">
            {hours.map((row) => (
                <p key={row.days} className="flex justify-between gap-6">
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                </p>
            ))}
        </div>
    );
}
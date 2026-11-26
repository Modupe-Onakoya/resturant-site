"use client"; // needs state for the form, validation and confirmation

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Icon from "@/components/ui/Icon";
import { button, input } from "@/lib/styles";

const weekdaySlots = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"];
const sundaySlots = ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"];
const MONDAY_MESSAGE = "We rest our fire on Mondays. Please choose Tuesday to Sunday.";

const getDay = (date: string) => new Date(`${date}T12:00:00`).getDay();

export default function ReserveForm() {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [minDate, setMinDate] = useState("");
    const [error, setError] = useState("");
    const [done, setDone] = useState(false);
    const [name, setName] = useState("");
    const [saved, setSaved] = useState(true);

    // Today's date is set after the page loads, so the server and browser HTML always match
    useEffect(() => {
        const t = new Date();
        setMinDate(
            `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`
        );
    }, []);

    const day = date ? getDay(date) : null;
    const closed = day === 1;
    const slots = day === null || closed ? [] : day === 0 ? sundaySlots : weekdaySlots;

    function handleDate(value: string) {
        setDate(value);
        setTime("");
        setError(value && getDay(value) === 1 ? MONDAY_MESSAGE : "");
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (closed) return setError(MONDAY_MESSAGE);
        if (!time) return setError("Please choose a time.");

        const data = Object.fromEntries(new FormData(event.currentTarget).entries());
        try {
            localStorage.setItem(
                "ember-salt-booking",
                JSON.stringify({ ...data, requestedAt: new Date().toISOString() })
            );
        } catch {
            setSaved(false);
        }
        setName(String(data.name).trim());
        setError("");
        setDone(true);
    }

    function reset() {
        setDone(false);
        setDate("");
        setTime("");
    }

    if (done) {
        return (
            <div role="status" className="min-w-0 rounded-[4px] border border-[#b9c8b1] bg-[#eef3ea] p-8">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#12332E] text-[#E8A91D]">
                    <Icon name="check" />
                </span>
                <h2 className="font-serif text-3xl leading-tight text-[#12332E]">
                    Thanks, {name}. We’ve noted your table and will email you to confirm.
                </h2>
                <p className="mt-5 text-sm leading-7 text-[#4a5c55]">
                    Portfolio demo only: no booking or email has been sent.{" "}
                    {saved
                        ? "Your request is saved only in this browser."
                        : "Browser storage is unavailable, so your request is shown for this session only."}
                </p>
                <button type="button" onClick={reset} className={`${button} mt-7`}>
                    Make another request <Icon name="arrow" />
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="min-w-0">
            <h2 className="mb-7 font-serif text-3xl text-[#12332E]">Request a booking</h2>

            <div className="grid gap-6 sm:grid-cols-2">
                <label className="text-sm font-medium text-[#12332E] sm:col-span-2">
                    Name
                    <input className={input} name="name" autoComplete="name" required maxLength={100} placeholder="Your full name" pattern=".*\S.*" />
                </label>

                <label className="text-sm font-medium text-[#12332E]">
                    Email
                    <input className={input} type="email" name="email" autoComplete="email" required placeholder="you@example.com" />
                </label>

                <label className="text-sm font-medium text-[#12332E]">
                    Phone
                    <input className={input} type="tel" name="phone" autoComplete="tel" required placeholder="Your phone number" />
                </label>

                <label className="min-w-0 text-sm font-medium text-[#12332E]">
                    Date
                    <input
                        className={input}
                        type="date"
                        name="date"
                        min={minDate}
                        value={date}
                        onChange={(e) => handleDate(e.target.value)}
                        required
                    />
                </label>

                <label className="text-sm font-medium text-[#12332E]">
                    Time
                    <select
                        className={`${input} disabled:cursor-not-allowed disabled:bg-[#f4f6f2] disabled:text-[#8a9890]`}
                        name="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        disabled={slots.length === 0}
                        required
                    >
                        <option value="" disabled>
                            {!date ? "Choose a date first" : closed ? "Closed on Mondays" : "Select a time"}
                        </option>
                        {slots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                        ))}
                    </select>
                </label>

                <label className="text-sm font-medium text-[#12332E] sm:col-span-2">
                    Number of guests
                    <select className={input} name="guests" defaultValue="2">
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                            <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                        ))}
                    </select>
                </label>

                <label className="text-sm font-medium text-[#12332E] sm:col-span-2">
                    Special requests <span className="font-normal text-[#6b7c75]">(optional)</span>
                    <textarea
                        className={`${input} min-h-28 resize-y`}
                        name="requests"
                        maxLength={1000}
                        placeholder="Allergies, a special occasion, or anything we should know."
                    />
                </label>
            </div>

            {error && (
                <p role="alert" className="mt-4 text-sm font-medium text-[#923b24]">{error}</p>
            )}

            <button type="submit" className={`${button} mt-6 w-full`}>
                Request booking <Icon name="arrow" />
            </button>

            <p className="mt-4 text-sm leading-6 text-[#6b7c75]">
                This is a portfolio demo. Requests are stored locally in your browser, not sent to a
                restaurant. Sunday seatings start at 16:00; Tuesday to Saturday at 17:00.
            </p>
        </form>
    );
}
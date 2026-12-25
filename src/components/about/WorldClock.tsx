"use client";

import { useSyncExternalStore } from "react";
import { aboutPage } from "@/content/site";

/* Live clocks for the "Who you'll be talking to" section on /about.
   Cities and labels live in `aboutPage.outside.clock` (src/content/site.ts). */

const { clock } = aboutPage.outside;
const OPEN = 9;
const CLOSE = 17;

const currentMinute = () => Math.floor(Date.now() / 60_000);

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

/** The current minute. `null` in the server HTML, which can't know the visitor's "now". */
const useMinute = () => useSyncExternalStore<number | null>(subscribe, currentMinute, () => null);

/** Wall-clock time in a time zone */
function timeIn(timeZone: string, minute: number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(minute * 60_000);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    label: `${get("hour")}:${get("minute")}`,
    hours: Number(get("hour")) + Number(get("minute")) / 60,
    weekend: ["Sat", "Sun"].includes(get("weekday")),
  };
}

const percent = (hours: number) => `${(hours / 24) * 100}%`;

/** Dark tile on the corner of the photo: my own time right now */
export function MyTime() {
  const minute = useMinute();
  return (
    <p className="bg-ink px-6 py-5 text-paper sm:px-7 sm:py-6">
      <span className="block font-display text-[clamp(2.5rem,4.4vw,3.5rem)] font-semibold leading-none tabular-nums tracking-[-0.03em]">
        {minute === null ? "--:--" : timeIn(clock.home.timeZone, minute).label}
      </span>
      <span className="mt-2 block text-sm leading-snug text-paper/75">{clock.home.label}</span>
    </p>
  );
}

/** One row per client city: its time now, and its 9 to 5 drawn on my 24-hour day */
export function ClientHours() {
  const minute = useMinute();
  const home = minute === null ? null : timeIn(clock.home.timeZone, minute);

  return (
    <div className="rounded-btn bg-card p-5 shadow-card sm:p-7">
      <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.01em]">{clock.heading}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{clock.note}</p>

      <ul className="mt-5 space-y-3.5">
        {clock.cities.map((city) => {
          const local = minute === null ? null : timeIn(city.timeZone, minute);
          /* Hours this city is behind me, always between 0 and 24 */
          const behind = home && local ? (((home.hours - local.hours) % 24) + 24) % 24 : 0;
          const atWork = !!local && !local.weekend && local.hours >= OPEN && local.hours < CLOSE;

          return (
            <li key={city.name} className="grid grid-cols-[4.75rem_1fr_3rem] items-center gap-3 sm:grid-cols-[6rem_1fr_3.25rem] sm:gap-4">
              <span className="text-sm font-semibold">{city.name}</span>
              <span aria-hidden="true" className="relative h-7 overflow-hidden rounded-small bg-accent-soft">
                {local && home && (
                  <>
                    <span
                      className={`absolute inset-y-0 rounded-small ${atWork ? "bg-accent" : "bg-ink/25"}`}
                      style={{ left: percent(OPEN + behind), width: percent(CLOSE - OPEN) }}
                    />
                    <span className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: percent(home.hours) }} />
                  </>
                )}
              </span>
              <span className="text-right text-base font-semibold tabular-nums">{local?.label ?? "--:--"}</span>
            </li>
          );
        })}
      </ul>

      {/* Hour scale, lined up with the bars */}
      <div aria-hidden="true" className="mt-2 grid grid-cols-[4.75rem_1fr_3rem] gap-3 text-xs tabular-nums text-muted sm:grid-cols-[6rem_1fr_3.25rem] sm:gap-4">
        <span className="relative col-start-2 h-5">
          {[0, 6, 12, 18, 24].map((h) => (
            <span
              key={h}
              className={`absolute top-0 ${h === 0 ? "" : h === 24 ? "-translate-x-full" : "-translate-x-1/2"}`}
              style={{ left: percent(h) }}
            >
              {String(h).padStart(2, "0")}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

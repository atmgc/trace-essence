"use client";
import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { DecorativeDivider } from "./features";
import { COHORTS, UPCOMING_COHORTS_ID } from "./cohorts";

// Calendly pre-selects a day when given ?month=YYYY-MM&date=YYYY-MM-DD
const withCalendlyDate = (url: string, date: string) =>
  `${url}?month=${date.slice(0, 7)}&date=${date}`;

export default function Investment() {
  const EARLY_BIRD_LINK =
    "https://calendly.com/tracessence/who-am-i-becoming-an-identity-shift-masterclass-cohort3";
  const REGULAR_LINK =
    "https://calendly.com/tracessence/who-am-i-becoming-an-identity-shift-masterclass-cohort3";

  // Paystack links (currently identical as requested, ready for you to update later)
  const PAYSTACK_EARLY_BIRD =
    "https://paystack.com/buy/who-am-i-becoming-masterclass-oelvvn";
  const PAYSTACK_REGULAR =
    "https://paystack.com/buy/who-am-i-becoming-masterclass-oelvvn";

  const [region, setRegion] = useState<"global" | "africa">("global");
  const [checkoutLink, setCheckoutLink] = useState(EARLY_BIRD_LINK);
  const [isExpired, setIsExpired] = useState(false);

  // Hide cohorts that have already started (checked in the browser so the
  // list stays current without a rebuild).
  const [upcoming, setUpcoming] = useState(COHORTS);
  const [selectedId, setSelectedId] = useState(COHORTS[0].id);
  const selectedCohort =
    upcoming.find((c) => c.id === selectedId) ?? upcoming[0];

  useEffect(() => {
    const now = new Date();
    const future = COHORTS.filter((c) => new Date(c.startsAt) > now);
    setUpcoming(future);
    if (future.length) setSelectedId(future[0].id);
  }, []);

  useEffect(() => {
    // Deadline: October 3, 2026 at 11:59 PM CDT
    const deadline = new Date("2027-10-03T23:59:59-05:00");
    const now = new Date();
    const expired = now > deadline;

    setIsExpired(expired);

    // Dynamic link generation based on deadline, region and chosen cohort
    if (region === "global") {
      const base = expired ? REGULAR_LINK : EARLY_BIRD_LINK;
      setCheckoutLink(
        selectedCohort ? withCalendlyDate(base, selectedCohort.date) : base,
      );
    } else {
      setCheckoutLink(expired ? PAYSTACK_REGULAR : PAYSTACK_EARLY_BIRD);
    }
  }, [region, selectedCohort]);

  return (
    <section className="w-full flex flex-col font-sans">
      {/* Top Section: Pricing Cards */}
      <div className="bg-white py-16 px-6 w-full flex flex-col items-center">
        {/* Heading */}
        <h2 className="text-[#1A1835] text-lg md:text-xl font-medium tracking-[0.15em] uppercase">
          Investment
        </h2>
        <DecorativeDivider />

        {/* Cards Container */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 max-w-4xl w-full justify-center items-stretch">
          {/* EARLY BIRD CARD */}
          <div
            className={`flex flex-col w-full md:w-[340px] rounded shadow-sm border transition-all duration-500 overflow-hidden ${
              isExpired
                ? "border-gray-300 opacity-60 grayscale"
                : "border-[#2A1635]"
            }`}
          >
            <div
              className={`py-3 text-center text-[13px] font-bold tracking-[0.15em] uppercase ${
                isExpired ? "bg-gray-400 text-white" : "bg-[#2A1635] text-white"
              }`}
            >
              {isExpired ? "Expired" : "Early Bird"}
            </div>

            <div className="bg-white py-12 px-6 flex flex-col items-center justify-center flex-grow">
              <span
                className={`text-6xl md:text-7xl font-serif mb-4 ${
                  isExpired ? "text-gray-400 line-through" : "text-[#2A1635]"
                }`}
              >
                $97
              </span>
              <span className="text-[13px] font-bold tracking-[0.15em] uppercase text-[#1A1835] mb-4">
                Limited Time Only
              </span>
              {/* <span
                className={`text-[13px] font-medium ${
                  isExpired ? "text-gray-500" : "text-[#B38D56]"
                }`}
              >
                *Early bird ends July 17th
              </span> */}
            </div>
          </div>

          {/* REGULAR PRICE CARD */}
          <div
            className={`flex flex-col w-full md:w-[340px] rounded shadow-sm border transition-all duration-500 overflow-hidden ${
              isExpired
                ? "border-[#B38D56] shadow-xl scale-105"
                : "border-[#E6DBCB]"
            }`}
          >
            <div
              className={`py-3 text-center text-[13px] font-bold tracking-[0.15em] uppercase ${
                isExpired
                  ? "bg-[#B38D56] text-white"
                  : "bg-[#E6DBCB] text-[#1A1835]"
              }`}
            >
              Regular Price
            </div>

            <div className="bg-white py-12 px-6 flex flex-col items-center justify-center flex-grow">
              <span className="text-6xl md:text-7xl font-serif mb-4 text-[#B38D56]">
                $147
              </span>
              <span className="text-[13px] font-bold tracking-[0.15em] uppercase text-[#1A1835]">
                After Early Bird Ends
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Details & CTA Banner */}
      <div className="relative bg-[#2A1635] w-full py-16 md:py-20 px-6 overflow-hidden">
        {/* Composite Background Asset */}
        <div className="absolute inset-0 w-full h-full opacity-60 mix-blend-screen pointer-events-none">
          <Image
            src="/images/gold-decorations.jpg"
            alt="Decorative gold dust and floral art"
            fill
            className="object-cover object-center"
            quality={100}
          />
        </div>

        {/* Top Gold Line */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-[#B38D56]/50"></div>

        {/* Centered Content Wrapper */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center">
          {/* Calendar Icon */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 -left-32 xl:-left-40">
            <CalendarDays
              className="w-20 h-20 text-[#B38D56]"
              strokeWidth={1}
            />
          </div>

          <h3 className="text-white text-lg md:text-xl lg:text-2xl font-serif uppercase tracking-[0.1em] mb-6 leading-relaxed shadow-sm">
            Your next chapter starts with <br className="hidden sm:block" />
            understanding who you are becoming.
          </h3>

          <div className="w-12 h-[1px] bg-[#B38D56] mb-6"></div>

          {/* Upcoming Cohorts */}
          <div
            id={UPCOMING_COHORTS_ID}
            className="w-full flex flex-col items-center mb-10 scroll-mt-[110px]"
          >
            <h4 className="text-[#B38D56] text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-2 drop-shadow-md">
              Upcoming Cohorts
            </h4>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-5">
              Choose your date &middot; All sessions 10:00 AM Central Time
            </p>

            <div
              role="radiogroup"
              aria-label="Choose a cohort"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full"
            >
              {upcoming.map((cohort) => {
                const selected = cohort.id === selectedCohort?.id;
                return (
                  <button
                    key={cohort.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedId(cohort.id)}
                    className={`flex flex-col items-center px-4 py-4 rounded border text-center transition-all duration-300 hover:cursor-pointer ${
                      selected
                        ? "border-[#B38D56] bg-[#B38D56]/20 shadow-lg"
                        : "border-white/20 bg-[#1A1835]/50 hover:border-[#B38D56]/60"
                    }`}
                  >
                    <span className="text-[#B38D56] text-[11px] font-bold tracking-[0.2em] uppercase mb-1">
                      {cohort.name}
                    </span>
                    <span className="text-white text-sm md:text-[15px] font-medium tracking-wide mb-1">
                      {cohort.displayDate}
                    </span>
                    <span className="text-white/80 text-xs tracking-[0.1em] uppercase">
                      {cohort.centralTime}
                      <span className="mx-2 text-white/40">|</span>
                      {cohort.watTime}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-white/80 text-sm font-serif italic mt-5 max-w-md leading-relaxed">
              More cohorts to be announced. Choose a cohort that works for you
              and reserve your spot. Early bird pricing is available.
            </p>
          </div>

          {/* Region Selector Tabs */}
          <div className="flex flex-col items-center mb-6 w-full max-w-sm">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-3">
              Select Your Registration Route
            </p>
            <div className="flex bg-[#1A1835]/60 p-1 rounded border border-[#B38D56]/20 w-full">
              <button
                type="button"
                onClick={() => setRegion("global")}
                className={`flex-1 py-2 text-xs uppercase tracking-wider font-medium rounded transition-all duration-300 ${
                  region === "global"
                    ? "bg-[#B38D56] text-white shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Global (USD)
              </button>
              <button
                type="button"
                onClick={() => setRegion("africa")}
                className={`flex-1 py-2 text-xs uppercase tracking-wider font-medium rounded transition-all duration-300 ${
                  region === "africa"
                    ? "bg-[#B38D56] text-white shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Africa (NG, GH, ZA, KE)
              </button>
            </div>
          </div>

          {selectedCohort && (
            <p className="text-white/70 text-xs uppercase tracking-widest mb-4">
              Registering for{" "}
              <span className="text-[#B38D56] font-semibold">
                {selectedCohort.name} &middot; {selectedCohort.displayDate}
              </span>
            </p>
          )}

          {/* Dynamic Registration Button */}
          <Link
            href={checkoutLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#B38D56] hover:bg-[#9A7745] text-white px-10 py-4 flex items-center transition-colors duration-300 rounded shadow-lg"
          >
            <span className="text-sm font-medium tracking-widest uppercase mr-3">
              {region === "global" ? "Register Now" : "Register via Paystack"}
            </span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { Quote } from "lucide-react";
import { DecorativeDivider } from "./features";

const reviews = [
  {
    name: "Anita",
    cohort: "Cohort 1",
    quote:
      "Tracy really took her time with the examples. There were a couple of things I thought I understood until she explained what they look like in everyday life. I had a page of notes by the end, and I’ve actually gone back to them.",
  },
  {
    name: "Ronke",
    cohort: "Cohort 1",
    quote:
      "I remember thinking, “Oh, so that’s what this is.” I knew my old life didn’t fit anymore, but I couldn’t explain why I felt so unsettled. Hearing Tracy describe that phase helped me make sense of where I was and what I could do next.",
  },
  {
    name: "Bryan",
    cohort: "Cohort 1",
    quote:
      "I really enjoyed that it was a group class. People were honest about what they were going through, and that kept the conversation lively. A couple of people asked questions I hadn’t even thought to ask, and their experiences helped me see my own situation differently.",
  },
  {
    name: "Mihaela",
    cohort: "Cohort 1",
    quote:
      "Being able to join from home made it easy for me to say yes. I also liked that I could sit with my notebook and think through how the examples applied to me. There’s one question Tracy asked that I still come back to when I’m going in circles about a decision.",
  },
  {
    name: "Ada",
    cohort: "Cohort 2",
    quote:
      "I was glad we had the recording. A few days later, I went back to the part about what to do once you know what phase you’re in. I caught something I’d missed the first time. It helped me get back on track with what I said I wanted to work on.",
  },
  {
    name: "David",
    cohort: "Cohort 2",
    quote:
      "The bit about falling back into old habits after you’ve made a decision felt very familiar. I’d been taking that as a sign I’d made the wrong call. The class helped me see how much of it was doing what I was used to, and gave me something practical to work on.",
  },
  {
    name: "Yencee",
    cohort: "Cohort 2",
    quote:
      "I was sitting there thinking about how many people I ask for advice before I make one decision. That was probably my biggest takeaway. I left wanting to pay attention to what I actually think before I call somebody else.",
  },
  {
    name: "Sammie",
    cohort: "Cohort 2",
    quote:
      "I saw three hours on the schedule and thought, okay, that’s a lot for a Saturday. It went quicker than I expected. There was a lot packed in, and I came away with a few things I could try that week.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-16 lg:py-24 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-[#1A1835] text-lg md:text-xl font-medium tracking-[0.15em] uppercase">
          What Participants Said
        </h2>
        <DecorativeDivider />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col bg-[#FDFCF8] border border-[#E6DBCB] rounded p-6"
            >
              <Quote
                aria-hidden="true"
                className="w-7 h-7 mb-4 text-[#B38D56] fill-[#B38D56]/20"
                strokeWidth={1.25}
              />
              <blockquote className="text-gray-700 text-sm leading-relaxed flex-grow">
                {review.quote}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-[#B38D56]/30">
                <span className="block text-[#1A1835] text-sm font-bold tracking-widest uppercase">
                  {review.name}
                </span>
                <span className="block text-[#B38D56] text-xs font-serif italic mt-1">
                  {review.cohort}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

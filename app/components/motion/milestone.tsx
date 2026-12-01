type MilestoneProps = {
  value: number;
  suffix: string;
  context: string;
};

// Accessibility notes (WCAG 1.3.1 Info and Relationships, 4.1.3 Status Messages):
// - The big number counts up from 0. A screen reader watching that text could read
//   "0K… 3K… 7K… 10K". So the animated copy is aria-hidden, and screen readers get ONE calm
//   sentence from the sr-only line instead: "10K Trips Planned".
// - The server renders the FINAL number. Google, no-JS visitors and reduced-motion visitors
//   see "10K", never a stuck "0K". hero-motion.tsx resets it to 0 only right before animating.
// - It's a <p>, not an <h4>: a number isn't a section title. Headings are for structure.
export default function Milestone({ value, suffix, context }: MilestoneProps) {
  const finalText = `${value}${suffix}`;

  return (
    <div data-milestone className="flex flex-col">
      <p className="sr-only">
        {finalText} {context}
      </p>
      <p
        aria-hidden="true"
        data-counter
        data-value={value}
        data-suffix={suffix}
        className="font-display text-[clamp(2.2rem,6.1vw,4rem)] font-bold uppercase leading-[1.2] tracking-[-0.035em]"
      >
        {finalText}
      </p>
      <span aria-hidden="true">{context}</span>
    </div>
  );
}

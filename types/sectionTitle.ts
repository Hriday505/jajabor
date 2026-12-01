export type SectionTitleProps = {
  /** Put this same id on <section aria-labelledby="..."> so screen readers name the section. */
  id: string;
  /** The normal (black) part of the title. */
  title: string;
  /** Optional coloured word(s) shown BEFORE the title, e.g. "India" in "India You Haven't Seen Yet". */
  highlight?: string;
  /** Optional small label above the title, e.g. "Beyond the usual". */
  eyebrow?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

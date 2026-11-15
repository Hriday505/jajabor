export type HeroInfoCard = {
  title: string;
  items: readonly string[];
};

export type HeroContent = {
  eyebrow: string;
  headline: readonly [string, string];
  subheadline: string;
  prompt: {
    label: string; // accessible label (visually hidden)
    placeholder: string;
    ctaLabel: string;
    suggestions: readonly string[];
  };
  plannerCard: HeroInfoCard;
  includesCard: HeroInfoCard;
  image: { src: string; alt: string };
};

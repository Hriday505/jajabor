export type ExperienceCategory = "theme-parks" | "sightseeing" | "nature" | "food";

/** "all" is not a real category. It only exists as a tab. */
export type ExperienceFilter = ExperienceCategory | "all";

export type Experience = {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: ExperienceCategory;
  duration: string;
  /** Starting price per person, in paise. */
  fromPricePaise: number;
  image: { src: string; alt: string };
};

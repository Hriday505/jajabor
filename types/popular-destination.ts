export type DestinationOrbSize = "small" | "medium" | "large";

export type PopularDestination = {
  id: string;
  name: string;
  slug: string;
  size: DestinationOrbSize;
  image: {
    src: string;
    alt: string;
    position: string;
  };
};

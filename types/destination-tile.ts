/** How big a tile is in the bento grid. "tall" = 2 rows, "wide" = 2 columns. */
export type DestinationTileSize = "tall" | "wide" | "normal";

export type DestinationTile = {
  id: string;
  name: string;
  slug: string;
  size: DestinationTileSize;
  image: {
    src: string;
    /** Describe the PHOTO. The name is already real text on top of it. */
    alt: string;
  };
};

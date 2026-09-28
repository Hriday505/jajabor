export type JourneyCtaStamp = {
  id: string;
  src: string;
  alt: string;
  className: string;
};

export type JourneyCtaContent = {
  title: string;
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  supportingText: string;
  signature: string;
  stamps: JourneyCtaStamp[];
};

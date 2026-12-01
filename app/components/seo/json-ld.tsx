export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Replace "<" so a string containing "</script>" can't break out of the tag (XSS).
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

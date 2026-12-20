import { JsonLd } from "@/components/JsonLd/JsonLd";

type SEOProps = {
  jsonLd?: Array<Record<string, unknown>>;
};

export const SEO = ({ jsonLd = [] }: SEOProps) => (
  <>
    {jsonLd.map((item, index) => (
      <JsonLd key={index} data={item} />
    ))}
  </>
);

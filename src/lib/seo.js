// The site is exported under /next-home but the home page is served at the domain
// root, so the root is the canonical address for both.
export const SITE_URL = "https://ratnashri.co.in/";

export const TITLE =
  "Aluminium Extrusion & Profile Manufacturers in Gujarat | Ratnashri";
export const DESCRIPTION =
  "Ratnashri Aluminium makes custom aluminium extrusions, profiles and sections near Ahmedabad for architecture, solar, engineering and furniture. Get a quote.";
export const OG_IMAGE = `${SITE_URL}next-home/og-image.jpg`;

const ORGANIZATION_ID = `${SITE_URL}#organization`;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Ratnashri Aluminium Pvt. Ltd.",
      alternateName: "Ratnashri Aluminium",
      url: SITE_URL,
      logo: `${SITE_URL}next-home/Logo1.png`,
      image: OG_IMAGE,
      description: DESCRIPTION,
      email: "sales@ratnashri.co.in",
      telephone: "+91-79-2756-1333",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "1307, 13th Floor, Phoenix, Vijay Cross Roads, Navrangpura",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "380009",
        addressCountry: "IN",
      },
      location: {
        "@type": "Place",
        name: "Ratnashri Aluminium Works",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Survey No. 1221, B/h Madhu Textiles, Near Nandasan Crossroads, Village Rajpur, Taluka Kadi",
          addressLocality: "Mehsana",
          addressRegion: "Gujarat",
          postalCode: "382715",
          addressCountry: "IN",
        },
      },
      sameAs: ["https://www.youtube.com/@RATNASHRIALUMINIUMPVTLTD"],
      knowsAbout: [
        "Aluminium extrusion",
        "Aluminium profiles",
        "Aluminium sections",
        "Extrusion dies",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Ratnashri Aluminium",
      inLanguage: "en-IN",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "VideoObject",
      name: "Ratnashri Aluminium - Corporate Film",
      description:
        "How aluminium is shaped inside the Ratnashri Aluminium extrusion plant.",
      thumbnailUrl: "https://i.ytimg.com/vi/qThH76yTfsU/maxresdefault.jpg",
      uploadDate: "2025-10-14T13:14:41-07:00",
      duration: "PT3M23S",
      embedUrl: "https://www.youtube.com/embed/qThH76yTfsU",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

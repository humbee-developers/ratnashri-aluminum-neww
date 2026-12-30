import styles from "./productRange.module.css";

const PRODUCTS_URL = "https://ratnashri.co.in/products/";

const RANGES = [
  {
    title: "Architectural aluminium sections",
    items: [
      ["Curtain wall sections", "curtain-wall-sections"],
      ["Door and partition sections", "door-partition-sections"],
      ["Sliding window series", "general-sliding-series"],
      ["Casement series", "casement-series"],
      ["Kitchen profile sections", "kitchen-profile-sections"],
      ["Modular furniture sections", "modular-furniture-sections"],
    ],
  },
  {
    title: "Industrial aluminium profiles",
    items: [
      ["Solar module sections", "solar-module-sections"],
      ["Heat sink sections", "heat-sink-sections"],
      ["Bus body sections", "bus-body-sections"],
      ["Elevator sections", "elevator-sections"],
      ["HVAC sections", "hvac-sections"],
      ["LED sections", "led-sections"],
    ],
  },
];

const FAQS = [
  {
    q: "What is aluminium extrusion?",
    a: "Aluminium extrusion is the process of heating an aluminium billet and pushing it through a shaped die. The metal comes out as a long profile with the same cross-section along its length, which is then cooled, stretched straight and cut to size.",
  },
  {
    q: "Do you make custom aluminium profiles?",
    a: "Yes. Ratnashri Aluminium makes custom and standard dies in-house, so a profile can be developed for your drawing as well as supplied from our standard sections.",
  },
  {
    q: "Where is the Ratnashri Aluminium plant?",
    a: "Our extrusion plant is at Village Rajpur, Taluka Kadi, District Mehsana, near Ahmedabad in Gujarat. The registered office is in Navrangpura, Ahmedabad.",
  },
];

export default function ProductRange() {
  return (
    <section className={styles.range} aria-labelledby="product-range">
      <h2 id="product-range" className={styles.heading}>
        Aluminium Profiles and Sections We Manufacture
      </h2>
      <div className={styles.columns}>
        {RANGES.map((range) => (
          <div key={range.title} className={styles.column}>
            <h3>{range.title}</h3>
            <ul>
              {range.items.map(([name, slug]) => (
                <li key={slug}>
                  <a href={`${PRODUCTS_URL}${slug}/`}>{name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <a className={styles.link} href={PRODUCTS_URL}>
        See all aluminium sections
      </a>

      <div className={styles.faq}>
        {FAQS.map(({ q, a }) => (
          <details key={q}>
            <summary>
              <h3>{q}</h3>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

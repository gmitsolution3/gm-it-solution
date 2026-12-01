const stackItems = [
  "Next.js & React",
  "TypeScript",
  "Node.js & Python",
  "React Native & Flutter",
  "PostgreSQL & MongoDB",
  "AWS & Vercel",
  "Figma Design Systems",
];

export default function TrustStrip() {
  return (
    <section className="sec--tight logos">
      <div className="wrap">
        <p className="logos__label">
          Trusted by 50+ businesses · Engineered with modern production stacks
        </p>
        <div className="logos__marquee">
          <div className="logos__track">
            {stackItems.map((item) => (
              <span key={item} className="logo-item">
                {item}
              </span>
            ))}
          </div>
          <div className="logos__track" aria-hidden="true">
            {stackItems.map((item) => (
              <span key={`${item}-dup`} className="logo-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useEffect, useState } from "react";

const data = [
  { year: 1970, info: "Sold first star" },
  { year: 1972, info: "Registered second buyer" },
  { year: 1976, info: "Sold 37 stars" },
  { year: 1981, info: "Sold star “Alpha Centauri”" },
  { year: 1985, info: "Reached 1,000 stars sold" },
  { year: 1988, info: "Sold star “Betelgeuse”" },
  { year: 1992, info: "Hit 10,000 stars sold" },
  { year: 1995, info: "Sold star “Vega Prime”" },
  { year: 2000, info: "Celebrated 100,000 stars sold" },
  { year: 2004, info: "Sold star “Rigel Blue”" },
  { year: 2010, info: "Half a million stars sold" },
  { year: 2013, info: "Sold star “Sirius Light”" },
  { year: 2016, info: "Introduced personalized star certificates" },
  { year: 2019, info: "Sold star “Orion Blaze”" },
  { year: 2022, info: "Reached 900,000 stars sold" },
  { year: 2024, info: "Hit 1 million stars sold!" },
];

export default function About() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, data.length);
  }, []);

  const selectedMilestone =
    selectedIndex !== null ? data[selectedIndex] : null;

  const handleClick = (clickedIndex) => {
    setSelectedIndex((prev) => (prev === clickedIndex ? null : clickedIndex));
  };

  return (
    <div className="about" id="about">
      <div className="decoration"></div>

      <main>
        <div className="about-section">
          <p className="subtitle">About Stellar Simulacra</p>

          <p className="content">
            We are committed to rendering the most breathtaking celestial
            phenomena with atomic precision. From ancient red giants to
            newborn nebulae, we bring the cosmos directly to your domain.
          </p>
          <p className="content">
            Utilizing quantum-grade spatial projection and real-time
            astronomical telemetry, our systems recreate cosmic environments
            that bridge the gap between imagination and physical reality.
          </p>
        </div>

        <div className="about-section card-big">
          <p className="subtitle">Mission</p>
          <p className="content">
            To democratize deep-space exploration by delivering hyper-accurate
            celestial simulations to every screen and physical space on Earth
            and beyond. We aim to collapse the distance between human
            imagination and the farthest reaches of the cosmos.
          </p>
          <p className="content">
            Through relentless innovation in spatial rendering and real-time
            astrophysics, we build the foundational engine that inspires the
            next generation of space explorers, artists, and scientific
            pioneers.
          </p>
        </div>

        <div className="about-section">
          <p className="subtitle">Our customers</p>
          <p className="content">
            Built for visionary creators, researchers, and space enthusiasts
            worldwide. Whether you are designing immersive digital worlds or
            curating deep-space exhibits, our patrons rely on us for unmatched
            astronomical fidelity.
          </p>
          <p className="content">
            From orbital habitats to ground-based observatories, our global
            clientele leverages our simulations to push the boundaries of
            spatial art, interactive education, and celestial storytelling.
          </p>
        </div>

        <div className="about-section">
          <p className="subtitle">History</p>
          <p className="content">
            Found in 1970, StellSi is one of the oldest and most prestigious star
            selling companies in the universe. See below more about our journey
            through the years.
          </p>

          <div className="timeline-wrapper">
            <div className="timeline-container">
              {selectedMilestone && (
                <div className="info-box card">
                  <h3>{selectedMilestone.year}</h3>
                  <p>{selectedMilestone.info}</p>
                </div>
              )}
              {data.map((item, index) => (
                <button
                  type="button"
                  key={item.year}
                  className={`year-box default-glow ${selectedIndex === index ? "active" : ""}`}
                  onClick={() => handleClick(index)}
                  ref={(el) => (itemRefs.current[index] = el)}
                >
                  {item.year}
                </button>
              ))}
            </div>


          </div>
        </div>

        <div className="about-section">
          <p className="subtitle">Policy and ethical guide</p>
          <p className="content">
            We are committed to the responsible synthesis of celestial data.
            Every simulated star system adheres to strict scientific integrity,
            ensuring that our digital renders honor real-world astronomical laws
            without misrepresenting celestial physics.
          </p>
          <p className="content">
            Our platform safeguards open access to space visualization while
            enforcing strict standards against deceptive digital alterations. We
            empower creators to explore the universe transparently, ethically,
            and with complete data provenance.
          </p>
          <p className="content">
            <a href="https://www.esa.int/" target="_blank" rel="noreferrer">
              Visit the ESA website →{" "}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
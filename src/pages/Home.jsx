import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import TopProducts from "./TopProducts";
import ParallaxCover from "./ParallaxCover";

export default function Home() {
  const navigate = useNavigate();

  const reviews = [
    {
      text: "An incredible journey through the stars!",
      name: "Lena M.",
      galaxy: "Andromeda",
    },
    {
      text: "Stellar views and amazing locals!",
      name: "Tariq A.",
      galaxy: "Milky Way",
    },
    {
      text: "Peaceful and full of cosmic wonder.",
      name: "Nina P.",
      galaxy: "Triangulum",
    },
    {
      text: "A must-visit for any space traveler.",
      name: "Carlos R.",
      galaxy: "Whirlpool",
    },
    {
      text: "Unexpected beauty beyond the nebula.",
      name: "Akira Y.",
      galaxy: "Sombrero",
    },
    {
      text: "Galactic cuisine is out of this world!",
      name: "Mira V.",
      galaxy: "Large Magellanic Cloud",
    },
  ];

  return (
    <div className="home">
            <ParallaxCover />
      <div className="decoration"></div>

      <div id="landingPage" className="main landing">
        <div className="hero">
          <p>Stellar
            <br></br> Simulacra</p>
          <p className="subtitle">Go beyond horizons</p>
          <div className="landing-decoration"></div>
          <div className="button_wrapper">
            <button
              className="shop_button"
              onClick={() => navigate("/catalogue")}
            >
              See selection
            </button>
          </div>
        </div>

        <div className="hero-info">
          <div className="info-wrapper card">
            <div className="top-branch">
              <span className="number">01</span>

            </div>

            <div className="content">
              <p>
                Trace your place among the cosmos. Every star in our catalog is
                uniquely registered and charted in the official celestial
                registry, complete with precise coordinates and custom naming
                rights. Claim a timeless piece of the night sky for yourself or
                someone extraordinary.
              </p>
              <div className="cta-row">
                <button
                  className="default-glow"
                  onClick={() => navigate("/catalogue")}
                >
                  See selection
                </button>
              </div>
            </div>
          </div>

          <div className="info-wrapper card">
            <div className="top-branch">
              <span className="number">02</span>

            </div>

            <div className="content">
              <p>
                For millennia, light has traveled across light-years just to
                reach your eyes. When you register a star with us, you aren't
                just buying a name—you are permanently linking a memory, a
                story, or a legacy to a burning beacon in deep space. Receive
                physical constellation maps, high-resolution astronomical
                renders, and verified observatory coordinates.
              </p>
            </div>
          </div>

          <div className="info-wrapper card">
            <div className="top-branch">
              <span className="number">03</span>

            </div>

            <div className="content">
              <p>
                From circumpolar beacons that never set to brilliant binaries in
                Ursa Major and Cygnus, explore our curated selection of
                visible-magnitude stars. Filter by constellation, brightness, or
                distance to find the perfect star that resonates with your
                journey.
              </p>
              <div className="cta-row">
                <button
                  className="default-glow"
                  onClick={() => navigate("/catalogue")}
                >
                  See selection
                </button>
              </div>
            </div>
          </div>
        </div>

        <TopProducts />

        <div id="hero-reasons" className="card-big">
          <p className="title">Credentials</p>
          <div className="reason-wrapper">
            <div className="text">
              <p className="title">Sustainable Stellar Cataloging</p>
              <p>
                We partner exclusively with deep-sky observatories and optical
                survey networks to ensure every listed star is accurately mapped
                without celestial overlap. Our ethical registry protocol
                guarantees that your claimed star remains uniquely
                yours—cataloged, verified, and preserved in our permanent public
                archive.
              </p>
            </div>
          </div>

          <div className="reason-wrapper">
            <div className="text">
              <p className="title">Certificates Recognized by the ESA</p>
              <p>
                Every registration comes with an official certificate of
                registry, cross-referenced with astronomical databases
                recognized by major space agencies. Complete with exact right
                ascension, declination, and spectral class, your ownership
                document is both a personal keepsake and a scientifically
                accurate record.
              </p>
              <a href="https://www.esa.int/" target="_blank">
                Visit the ESA website →
              </a>
            </div>
          </div>
        </div>

        <div id="reviews">
          <p className="title">What people say</p>
          <div className="reviews-wrapper">
            {reviews.map((review, index) => (
              <div key={index} className="card">
                <p>"{review.text}"</p>
                <p>
                  {review.name}, from {review.galaxy}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="contact-area card-big">
          <p className="title">Contact us</p>

          <div className="contact-middle-row">
            <p className="subtitle">
              Have questions about a star registration, gift delivery, or custom order?
            </p>

            <div className="contact-info">
              <a className="contact-item" href="tel:+440744123345" aria-label="Phone number">
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+440744123345</span>
              </a>

              <a
                className="contact-item"
                href="mailto:star_shop@starhoo.com"
                aria-label="Email"
              >
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>star_shop@starhoo.com</span>
              </a>
            </div>
          </div>

          <div className="contact-action">
            <Link to="/contact" className="buttonMirorLink">
              Contact page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

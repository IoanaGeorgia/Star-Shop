import React, { useEffect, useState } from "react";
import classO from "../assets/AST_SC_O.png";
import classA from "../assets/AST_SC_A.png";
import classB from "../assets/AST_SC_B.png";
import classF from "../assets/AST_SC_F.png";
import classG from "../assets/AST_SC_G.png";
import classK from "../assets/AST_SC_K.png";
import classM from "../assets/AST_SC_M.png";
import { useNavigate, useLocation } from "react-router-dom";
import Loading from "./Loading"
import Error from "./Error";


export default function TopProducts() {
  const [stars, setStars] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

const handleSeeMore = (star) => {
  const targetPath = "/buy-star";
  navigate(targetPath, { state: { star }, replace: location.pathname === targetPath });
  if (location.pathname === targetPath) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

  const imageBySpectral = {
    O: classO,
    A: classA,
    B: classB,
    F: classF,
    G: classG,
    K: classK,
    M: classM,
  };


  const getSpectralImage = (spectralClass) => {
    const spectralType = spectralClass?.charAt(0);
    return imageBySpectral[spectralType] || classO;
  };


  const fetchStars = async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch("/api/stars/topstars");

      if (!response.ok) {
        setError(true);
      }

      const data = await response.json();
      if (data.data.length === 0) {
        setError(true);
        setStars([])
      } else {
        setError(false)
        setStars(data.data.slice(1,5));
      }
    } catch (error) {
      setStars([])
      setError(true);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchStars();
  }, []);

  return (
    <div className="catalogue top-stars">
      <div className="catalogue-wrapper">
        <p className="title">Top bought</p>
        <div className="star-area">
          {isLoading && (
            <Loading />
          )}

          {isError && (
            <Error />
          )}

          {!isLoading &&
            stars.map((star, index) => (
              <div className="star-product-wrapper" key={index}>
                  <div className="star-product-wrapper-inner card">
                    <img
                      src={getSpectralImage(star.spectral_class)}
                      alt={star.name}
                    />

                    <div className="content">
                      <p className="title">{star.name}</p>
                      <li>{star.constellation}</li>

                      <button
                        type="button"
                        className="default-glow clear"
                        onClick={() => handleSeeMore(star)}
                        aria-label={`See more for ${star.name ?? "star"}`}
                        title="See more"
                      >
                        <svg
                          className="cart-icon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <circle cx="9" cy="21" r="1" />
                          <circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        See more
                      </button>
                    </div>
                  </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}

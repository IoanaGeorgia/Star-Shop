import logo from "../assets/logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.auth.user);

  const [isMobile, setIsMobile] = useState(false);

  const itemsInCart = useSelector((state) => state.cart.items.length);

  useEffect(() => {
    setIsMobile(false);
  }, [location.pathname]);

  function formatUsername(username) {
    if (!username) return "";
    return username.charAt(0).toUpperCase();
  }

  return (
    <div className="header">
      <div className="logo" onClick={() => navigate("/")}>
        <img src={logo} alt="StellSi logo" />
        <span>StellSi</span>
      </div>

      {!isMobile && (
        <div className="nav-buttons">
          <button className="default-glow clear" onClick={() => navigate("/about")}>
            About
          </button>
          <button className="default-glow clear" onClick={() => navigate("/contact")}>
            Contact
          </button>
          <button className="default-glow clear" onClick={() => navigate("/catalogue")}>
            Catalogue
          </button>

          <div className="cart-btn-wrapper">
              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="headerCart default-glow clear"
                title="See your cart"
                aria-label="see your cart"
              >
                See cart
              </button>
              {itemsInCart > 0 && <span className="cart-badge">{itemsInCart}</span>}
            </div>

          {user ? (
            <button
              onClick={() => navigate("/user")}
              title="view your profile"
              aria-label="view your profile"
              className="user-info default-glow clear"
            >
              <span>Hi, {formatUsername(user.username)}</span>
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              title="register or login"
              aria-label="redirect to login page"
              className="default-glow clear"
            >
              Login
            </button>
          )}
        </div>
      )}

      <button
        className="mobileToggle default-glow clear"
        onClick={() => setIsMobile(!isMobile)}
      >
        ≡
      </button>

      {isMobile && (
        <div className="mobileWrapper">
          <button
            className="close default-glow clear"
            onClick={() => setIsMobile(!isMobile)}
          >
            ×
          </button>
          <div className="nav-buttons">
            <button className="default-glow clear clear" onClick={() => navigate("/about")}>
              About
            </button>
            <button className="default-glow clear clear" onClick={() => navigate("/contact")}>
              Contact
            </button>
            <button className="default-glow clear clear" onClick={() => navigate("/catalogue")}>
              Catalogue
            </button>

            <div className="cart-btn-wrapper">
              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="headerCart default-glow clear"
                title="See your cart"
                aria-label="see your cart"
              >
                See cart
              </button>
              {itemsInCart > 0 && <span className="cart-badge">{itemsInCart}</span>}
            </div>

            {user ? (
              <button
                onClick={() => navigate("/user")}
                title="view your profile"
                aria-label="view your profile"
                className="user-info default-glow clear"
              >
                <span>See your account</span>
              </button>
            ) : (
              <button
                onClick={() => navigate("/login")}
                title="register or login"
                aria-label="redirect to login page"
                className="default-glow clear"
              >
                Login or register
              </button>
            )}

            <div className="logo" onClick={() => navigate("/")}>
              <img src={logo} alt="StellSi logo" />
              <span>StellSi</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
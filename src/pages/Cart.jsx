import React, { useState, useEffect } from "react";
import classO from "../assets/AST_SC_O.png";
import classA from "../assets/AST_SC_A.png";
import classB from "../assets/AST_SC_B.png";
import classF from "../assets/AST_SC_F.png";
import classG from "../assets/AST_SC_G.png";
import classK from "../assets/AST_SC_K.png";
import classM from "../assets/AST_SC_M.png";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  deleteItemFromCart,
  emptyCart,
} from "../slices/cart";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import Error from "./Error";
import TopProducts from "./TopProducts";

const CITIES_DATA = [
  { city: "Aethelgard", zip: "AE-101" },
  { city: "Oakhaven", zip: "OK-302" },
  { city: "Valeria Prime", zip: "VP-909" },
  { city: "Verdant Reach", zip: "VR-404" },
  { city: "Silverpeak", zip: "SP-707" },
  { city: "Emberfall", zip: "EF-505" },
  { city: "Lunaria", zip: "LN-808" },
];

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [totalToPay, setTotalToPay] = useState(0);
  const [voucher, setVoucher] = useState({
    name: "",
    value: "",
    id: "",
    loading: false,
    error: false,
    success: false,
  });

  const [voucherAdded, setVoucherAdded] = useState(false);

  const totalSum = () => {
    const temp = cartItems.reduce(
      (acc, item) => acc + (item.count ?? 1) * 20000,
      0
    );
    setTotalToPay(temp);
  };

  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(cartItems));
    totalSum();
  }, [cartItems]);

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

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    differentShipping: false,
    shippingFullName: "",
    shippingAddress: "",
    shippingCity: "",
    shippingZip: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "full name is required";
    } else if (formData.fullName.trim().length < 10) {
      newErrors.fullName = "Name has to be at least 10 letters long";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.zip.trim()) newErrors.zip = "Postal code is required";

    if (formData.differentShipping) {
      if (!formData.shippingFullName.trim()) {
        newErrors.shippingFullName = "Shipping name is required";
      }
      if (!formData.shippingAddress.trim()) {
        newErrors.shippingAddress = "Shipping address is required";
      }
      if (!formData.shippingCity.trim()) {
        newErrors.shippingCity = "Shipping city is required";
      }
      if (!formData.shippingZip.trim()) {
        newErrors.shippingZip = "Shipping postal code is required";
      }
    }

    if (!user) {
      newErrors.user = "You have to login or create an account to buy this item!";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!validateForm()) {
      return;
    }

    const newErrors = {};

    const orderData = {
      userId: user.id,
      totalSum: cartItems.length * 20000,
      voucherId: voucher?.id || null,
      billingAddress: {
        fullName: formData.fullName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        zip: formData.zip,
      },
      items: cartItems.map((item) => ({
        price: 20000,
        quantity: item.count ?? 1,
        starDetails: {
          name: item.name,
          constellation: item.constellation,
          right_ascension: item.right_ascension,
          declination: item.declination,
          apparent_magnitude: item.apparent_magnitude,
          absolute_magnitude: item.absolute_magnitude,
          distance_light_year: item.distance_light_year,
          spectral_class: item.spectral_class,
        },
      })),
      shippingAddress: formData.differentShipping
        ? {
            fullName: formData.shippingFullName,
            address: formData.shippingAddress,
            city: formData.shippingCity,
            zip: formData.shippingZip,
          }
        : {
            fullName: formData.fullName,
            address: formData.address,
            city: formData.city,
            zip: formData.zip,
          },
    };

    setLoading(true);
    const response = await fetch("/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      newErrors.form = "There was an error placing your order. Please try again.";
      setErrors((prev) => ({ ...prev, ...newErrors }));
      setLoading(false);
      return;
    }

    const data = await response.json();
    if (data.error) {
      newErrors.form = "A server error has occured.";
      setErrors((prev) => ({ ...prev, ...newErrors }));
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
    dispatch(emptyCart());
  };

  const handleCityChange = (e, isShipping = false) => {
    const selectedCity = e.target.value;
    const matched = CITIES_DATA.find(
      (item) => item.city.toLowerCase() === selectedCity.toLowerCase()
    );

    if (isShipping) {
      setFormData((prev) => ({
        ...prev,
        shippingCity: selectedCity,
        shippingZip: matched ? matched.zip : prev.shippingZip,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        city: selectedCity,
        zip: matched ? matched.zip : prev.zip,
      }));
    }
  };

  const calculateVoucher = async () => {
    setVoucher((prev) => ({ ...prev, error: "" }));
    const code = voucher.name.trim();
    if (!code || code.length < 4 || code.length > 9) {
      setVoucher((prev) => ({ ...prev, error: "Invalid voucher code" }));
      return;
    }
    setVoucher((prev) => ({ ...prev, loading: true }));
    try {
      const response = await fetch("/api/order/voucher", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ voucherCode: code }),
      });

      if (!response.ok) {
        setVoucher((prev) => ({
          ...prev,
          error: "Invalid voucher code",
          loading: false,
        }));
        return;
      }

      const data = await response.json();

      if (data.error) {
        if (data.code) {
          if (data.code === "VOUCHER_EXPIRED") {
            setVoucher((prev) => ({
              ...prev,
              error: "This voucher code has already expired",
              loading: false,
            }));
            return;
          }
          if (data.code === "NO_VOUCHER") {
            setVoucher((prev) => ({
              ...prev,
              error: "Voucher code doesn't exist",
              loading: false,
            }));
            return;
          }
          setVoucher((prev) => ({
            ...prev,
            error: "Invalid voucher code",
            loading: false,
          }));
          return;
        }
      }

      setVoucherAdded(true);

      let tempString = "";
      let temp;

      if (data.data.percent) {
        temp = totalToPay - (totalToPay * data.data.sum) / 100;
        tempString = data.data.sum + "%";
      } else {
        temp = totalToPay - data.data.sum;
        tempString = data.data.sum + "EE";
      }

      setTotalToPay(temp);
      setVoucher((prev) => ({
        ...prev,
        name: data.data.code,
        value: tempString,
        loading: false,
        success: true,
        id: data.data.id,
      }));
    } catch (error) {
      setVoucher((prev) => ({ ...prev, error: true, loading: false }));
    }
  };

  const removeVoucher = () => {
    totalSum();
    setVoucherAdded(false);
    setVoucher({
      name: "",
      value: "",
      id: "",
      loading: false,
      error: false,
      success: false,
    });
  };

  return (
    <div className="cart">
      <div className="cart-wrapper">
        <div className="catalogue-wrapper-header">
          <p className="title secondary-title">Your cart</p>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <>
            {errors.form ? (
              <Error />
            ) : (
              <div className="cart-inner-wrapper card-big">
                {cartItems.length === 0 ? (
                  <div className="cart-empty-state">
                    {!success && (
                      <div className="error no-items">No items in cart</div>
                    )}
                    {success && (
                      <p className="success-order">
                        Order successfully registered
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="item-area">
                      {!user && (
                        <div className="userAuth">
                          <button
                            type="button"
                            onClick={() => navigate("/login")}
                          >
                            Log in
                          </button>
                          or
                          <button
                            type="button"
                            onClick={() => navigate("/register")}
                          >
                            Register
                          </button>
                        </div>
                      )}
                      <div className="cart-items">
                        {cartItems.map((star, index) => (
                          <div
                            className="card"
                            key={star.id || star.name || index}
                          >
                            <div>
                              <img
                                src={getSpectralImage(star.spectral_class)}
                                alt={star.name || "Star"}
                              />
                              <span>{star.name}</span>
                            </div>
                            <div className="actions">
                              <div className="changeCount">
                                <button
                                  type="button"
                                  className="default-glow clear"
                                  onClick={() => dispatch(addToCart(star))}
                                >
                                  +
                                </button>
                                <div>{star.count ?? 1}</div>
                                <button
                                  type="button"
                                  className="default-glow clear"
                                  onClick={() => dispatch(removeFromCart(star))}
                                >
                                  -
                                </button>
                              </div>

                              <button
                                type="button"
                                className="delete"
                                onClick={() => dispatch(deleteItemFromCart(star))}
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        ))}
                        <div className="cart-info">
                          <p>
                            <span>Total to pay:</span> {totalToPay}EE
                          </p>
                          <div className="voucher-area">
                            <p>Have a voucher?</p>
                            <input
                              type="text"
                              value={voucher.name}
                              onChange={(e) =>
                                setVoucher((prev) => ({
                                  ...prev,
                                  name: e.target.value,
                                }))
                              }
                              placeholder="Add your voucher here!"
                            />
                            <button
                              type="button"
                              className="default-glow"
                              onClick={() => calculateVoucher()}
                              disabled={voucherAdded}
                            >
                              Use voucher
                            </button>
                            {voucher.error && (
                              <p className="error">{voucher.error}</p>
                            )}
                            {voucher.loading && <Loading size="sm" />}
                            {voucher.success && (
                              <p>
                                Your -{voucher.value} voucher was successfully
                                registered!
                              </p>
                            )}
                            {voucherAdded && (
                              <div className="delete-voucher-remove">
                                <p>Your voucher code:{voucher.name}</p>
                                <button
                                  type="button"
                                  className="default-glow removeVoucher"
                                  onClick={() => removeVoucher()}
                                >
                                  remove voucher
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="payment-area">
                      <p className="subtitle">Order details</p>
                      <form
                        onSubmit={handleSubmit}
                        className="checkout-form"
                        noValidate
                      >
                        <p>Billing Information</p>

                        <div>
                          <label htmlFor="fullName">Full name</label>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                          />
                          {errors.fullName && (
                            <p className="error">{errors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="email">Email</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="name@example.com"
                          />
                          {errors.email && (
                            <p className="error">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="address">Billing Address</label>
                          <input
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Street, number, sector"
                          />
                          {errors.address && (
                            <p className="error">{errors.address}</p>
                          )}
                        </div>

                        <datalist id="city-list">
                          {CITIES_DATA.map((item) => (
                            <option key={item.city} value={item.city}>
                              {item.zip}
                            </option>
                          ))}
                        </datalist>

                        <div>
                          <label htmlFor="city">City</label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            list="city-list"
                            value={formData.city}
                            onChange={(e) => handleCityChange(e, false)}
                            placeholder="Type to search cities..."
                          />
                          {errors.city && (
                            <p className="error">{errors.city}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="zip">ZIP Code</label>
                          <input
                            type="text"
                            id="zip"
                            name="zip"
                            value={formData.zip}
                            onChange={handleChange}
                            placeholder="e.g. EF-505"
                          />
                          {errors.zip && <p className="error">{errors.zip}</p>}
                        </div>

                        <div className="checkbox-field">
                          <label className="custom-checkbox">
                            <input
                              type="checkbox"
                              name="differentShipping"
                              checked={formData.differentShipping}
                              onChange={handleChange}
                            />
                            <span className="checkmark"></span>
                            Ship to a different address
                          </label>
                        </div>

                        {formData.differentShipping && (
                          <div className="shipping-section">
                            <p>Shipping Information</p>

                            <div>
                              <label htmlFor="shippingFullName">
                                Recipient Name
                              </label>
                              <input
                                type="text"
                                id="shippingFullName"
                                name="shippingFullName"
                                value={formData.shippingFullName}
                                onChange={handleChange}
                                placeholder="Recipient full name"
                              />
                              {errors.shippingFullName && (
                                <p className="error">
                                  {errors.shippingFullName}
                                </p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="shippingAddress">
                                Shipping Address
                              </label>
                              <input
                                type="text"
                                id="shippingAddress"
                                name="shippingAddress"
                                value={formData.shippingAddress}
                                onChange={handleChange}
                                placeholder="Shipping street and number"
                              />
                              {errors.shippingAddress && (
                                <p className="error">
                                  {errors.shippingAddress}
                                </p>
                              )}
                            </div>

                            <div className="form-row">
                              <div>
                                <label htmlFor="shippingCity">City</label>
                                <input
                                  type="text"
                                  id="shippingCity"
                                  name="shippingCity"
                                  list="city-list"
                                  value={formData.shippingCity}
                                  onChange={(e) => handleCityChange(e, true)}
                                  placeholder="Type to search cities..."
                                />
                                {errors.shippingCity && (
                                  <p className="error">
                                    {errors.shippingCity}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label htmlFor="shippingZip">ZIP Code</label>
                                <input
                                  type="text"
                                  id="shippingZip"
                                  name="shippingZip"
                                  value={formData.shippingZip}
                                  onChange={handleChange}
                                  placeholder="e.g. EF-505"
                                />
                                {errors.shippingZip && (
                                  <p className="error">{errors.shippingZip}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        <button type="submit" className="default-glow">
                          Place Order
                        </button>

                        {errors.user && (
                          <p className="error">{errors.user}</p>
                        )}

                        {!user && (
                          <div className="userAuth">
                            <button
                              type="button"
                              onClick={() => navigate("/login")}
                            >
                              Log in
                            </button>
                            or
                            <button
                              type="button"
                              onClick={() => navigate("/register")}
                            >
                              Register
                            </button>
                          </div>
                        )}
                      </form>
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
      <TopProducts />
    </div>
  );
}
import { useState } from "react";
import Loading from "./Loading";
import Error from "./Error";

export default function Contact() {

  const [isLoading, setIsLoading] = useState(false)
  const [error, setIsError] = useState(false);
  const [success, setSuccess] = useState(false);


  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: [],
    email: [],
    message: [],
  });

  const handleInput = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  async function submitForm(e) {
    e.preventDefault();

    const newErrors = {
      name: [],
      email: [],
      message: [],
    };

    if (!data.name.trim()) {
      newErrors.name.push("Name is required");
    } else if (data.name.trim().length < 2) {
      newErrors.name.push("Name is invalid (too short)");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      newErrors.email.push("Email is required");
    } else if (!emailRegex.test(data.email)) {
      newErrors.email.push("Email address is invalid");
    }

    if (!data.message.trim()) {
      newErrors.message.push("Message is required");
    } else if (data.message.trim().length < 10) {
      newErrors.message.push(
        "Message is invalid (must be at least 10 characters)",
      );
    }

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((arr) => arr.length > 0);

    if (!hasErrors) {
      setIsLoading(true);
      try {
        const response = await fetch('/api/contact', {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify(data)
        })

        if (!response.ok) {
          setIsError(true)
          setIsLoading(false)
          return
        }

        const res = await response.json()

        if (res.error) {
          setIsError(true)
          setIsLoading(false)
          return
        }

        setIsLoading(false);
        setSuccess(true);


      } catch (error) {
        setIsError(true)
        setIsLoading(false)
      }
    }
  };

  return (
    <div className="side contact">
      <div className="secondary-decoration decoration"></div>

      <div className="side-wrapper">
        <p className="title secondary-title">Contact</p>
        <p className=" subtitle">Find us anytime at:</p>

        <div className="card contact-card">
          <div className="contact-row">
            <span className="contact-label">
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
              <span>Phone</span>
            </span>
            <a className="contact-value" href="tel:+440744123345">
              +440744123345
            </a>
          </div>

          <div className="contact-row">
            <span className="contact-label">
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
              <span>Email</span>
            </span>
            <a className="contact-value" href="mailto:star_shop@starhoo.com">
              star_shop@starhoo.com
            </a>
          </div>

          <div className="contact-row">
            <span className="contact-label">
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
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Address</span>
            </span>
            <span className="contact-value">Ember City, Colona River, Emberfall</span>
          </div>
        </div>

        <div className="form-wrapper">
          <p className="subtitle">Have anything to share with us?</p>
          <p className="subtitle">Leave a message below:</p>

          {
            isLoading ? <Loading /> : <> {error ? <Error /> :
              <>{success ? <div className="success">Message successfully sent</div> :
                <form>
                  <label>Name:</label>
                  <input
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleInput}
                    maxLength="255"
                    placeholder="Your name"
                  />
                  {errors.name &&
                    errors.name.map((error, i) => (
                      <p className="error" key={i}>
                        {error}
                      </p>
                    ))}

                  <label>Email address:</label>
                  <input
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={handleInput}
                    maxLength="255"
                    placeholder="Your email address"
                  />
                  {errors.email &&
                    errors.email.map((error, i) => (
                      <p className="error" key={i}>
                        {error}
                      </p>
                    ))}

                  <label>Your message for us:</label>
                  <textarea
                    name="message"
                    value={data.message}
                    onChange={handleInput}
                    maxLength="1000"
                    placeholder="Your message for us"
                  />
                  {errors.message &&
                    errors.message.map((error, i) => (
                      <p className="error" key={i}>
                        {error}
                      </p>
                    ))}
                  <button className="default-glow" onClick={submitForm}>
                    Submit
                  </button>
                </form>}</>}</>}


        </div>
      </div>
    </div>
  );
}

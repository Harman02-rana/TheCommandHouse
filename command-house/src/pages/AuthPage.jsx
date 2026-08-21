import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BRAND } from "../data/products";

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [tab, setTab] = useState(
    location.pathname === "/signup" ? "signup" : "signin"
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [forgotNote, setForgotNote] = useState(false);
  const [confirmationNote, setConfirmationNote] = useState(false);

  const [signinForm, setSigninForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    fullName: "",
    email: "",
    password: "",
    accountType: "individual",
    agree: false,
  });

  const switchTab = (next) => {
    setTab(next);
    setError("");
    setConfirmationNote(false);
    navigate(next === "signin" ? "/login" : "/signup", { replace: true });
  };

  const handleSignin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(signinForm.email, signinForm.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (!signupForm.agree) {
      setError("Please accept the privacy policy to continue.");
      return;
    }
    setSubmitting(true);
    try {
      const { confirmationRequired } = await register(signupForm);
      if (confirmationRequired) {
        setConfirmationNote(true);
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={tab === "signin" ? "active" : ""}
            onClick={() => switchTab("signin")}
          >
            Sign in
          </button>
          <button
            type="button"
            className={tab === "signup" ? "active" : ""}
            onClick={() => switchTab("signup")}
          >
            Sign up
          </button>
        </div>

        {tab === "signin" ? (
          <>
            <h1>Sign in to your account</h1>
            <form onSubmit={handleSignin} className="auth-form">
              <input
                type="email"
                placeholder="Email"
                value={signinForm.email}
                onChange={(e) =>
                  setSigninForm((f) => ({ ...f, email: e.target.value }))
                }
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={signinForm.password}
                onChange={(e) =>
                  setSigninForm((f) => ({ ...f, password: e.target.value }))
                }
                required
              />
              {error && <p className="auth-error">{error}</p>}
              <button type="submit" className="btn-primary auth-submit" disabled={submitting}>
                {submitting ? "Signing in..." : "Log In"}
              </button>
              <div className="auth-row">
                <label className="auth-checkbox">
                  <input type="checkbox" /> Remember me
                </label>
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => setForgotNote(true)}
                >
                  Forgot Password?
                </button>
              </div>
              {forgotNote && (
                <p className="auth-note">
                  Password reset isn't set up yet — message us on{" "}
                  <a
                    href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                      "Hi! I forgot my password for my account on The Command House website."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>{" "}
                  and we'll help you out.
                </p>
              )}
            </form>
          </>
        ) : (
          <>
            <h1>Create an account</h1>
            {confirmationNote ? (
              <p className="auth-note">
                Almost there — we've sent a confirmation link to{" "}
                <strong>{signupForm.email}</strong>. Click it to activate your
                account, then come back and sign in.
              </p>
            ) : (
              <form onSubmit={handleSignup} className="auth-form">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={signupForm.fullName}
                  onChange={(e) =>
                    setSignupForm((f) => ({ ...f, fullName: e.target.value }))
                  }
                />
                <input
                  type="email"
                  placeholder="Email *"
                  value={signupForm.email}
                  onChange={(e) =>
                    setSignupForm((f) => ({ ...f, email: e.target.value }))
                  }
                  required
                />
                <input
                  type="password"
                  placeholder="Password *"
                  value={signupForm.password}
                  onChange={(e) =>
                    setSignupForm((f) => ({ ...f, password: e.target.value }))
                  }
                  required
                  minLength={6}
                />

                <div className="auth-radio-group">
                  <label className="auth-radio">
                    <input
                      type="radio"
                      name="accountType"
                      checked={signupForm.accountType === "individual"}
                      onChange={() =>
                        setSignupForm((f) => ({ ...f, accountType: "individual" }))
                      }
                    />
                    Individual
                  </label>
                  <label className="auth-radio">
                    <input
                      type="radio"
                      name="accountType"
                      checked={signupForm.accountType === "institution"}
                      onChange={() =>
                        setSignupForm((f) => ({ ...f, accountType: "institution" }))
                      }
                    />
                    Institution / Bulk Buyer
                  </label>
                </div>

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="btn-primary auth-submit" disabled={submitting}>
                  {submitting ? "Creating account..." : "Register"}
                </button>

                <label className="auth-checkbox auth-policy">
                  <input
                    type="checkbox"
                    checked={signupForm.agree}
                    onChange={(e) =>
                      setSignupForm((f) => ({ ...f, agree: e.target.checked }))
                    }
                  />
                  I confirm that I have read and accepted the privacy policy
                </label>
              </form>
            )}
          </>
        )}
      </div>
    </section>
  );
}

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register, sendPasswordReset } = useAuth();

  const [tab, setTab] = useState(
    location.pathname === "/signup" ? "signup" : "signin"
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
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
    setForgotMode(false);
    setResetSent(false);
    navigate(next === "signin" ? "/login" : "/signup", { replace: true });
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await sendPasswordReset(resetEmail);
      setResetSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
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
          forgotMode ? (
            <>
              <h1>Reset your password</h1>
              {resetSent ? (
                <p className="auth-note">
                  If an account exists for <strong>{resetEmail}</strong>,
                  we've sent a password reset link — check your inbox (and
                  spam folder) and follow the link to set a new password.
                </p>
              ) : (
                <form onSubmit={handleForgotSubmit} className="auth-form">
                  <input
                    type="email"
                    placeholder="Email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                  />
                  {error && <p className="auth-error">{error}</p>}
                  <button
                    type="submit"
                    className="btn-primary auth-submit"
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Send Reset Link"}
                  </button>
                </form>
              )}
              <div className="auth-row">
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setForgotMode(false);
                    setResetSent(false);
                    setError("");
                  }}
                >
                  &larr; Back to Sign in
                </button>
              </div>
            </>
          ) : (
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
                    onClick={() => {
                      setForgotMode(true);
                      setResetEmail(signinForm.email);
                      setError("");
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
              </form>
            </>
          )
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

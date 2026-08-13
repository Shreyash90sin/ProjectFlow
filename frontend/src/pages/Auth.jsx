import { useState } from "react";

import {
  loginUser,
  registerUser,
  forgotPassword,
  resetPassword,
} from "../api/api";

function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });

    setError("");
    setSuccess("");
  };

  // =========================
  // LOGIN / REGISTER
  // =========================

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      let data;

      if (mode === "login") {
        data = await loginUser({
          email: form.email,
          password: form.password,
        });
      } else {
        data = await registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
        });
      }

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      onLogin(data.user);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FORGOT PASSWORD
  // =========================

  const handleForgotPassword = async (event) => {
    event.preventDefault();

    if (!form.email) {
      setError("Enter your email address first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const data = await forgotPassword(form.email);

      // Development only:
      // Backend gives us the reset token.
      setResetToken(data.resetToken);

      setSuccess("Reset token generated.");

      // Move to reset screen
      setMode("reset");

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // RESET PASSWORD
  // =========================

  const handleResetPassword = async (event) => {
    event.preventDefault();

    if (!resetToken) {
      setError("Reset token is missing.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await resetPassword(
        resetToken,
        newPassword
      );

      setSuccess(
        "Password reset successfully. You can now sign in."
      );

      setNewPassword("");
      setResetToken("");

      // Give user a moment to see success message
      setTimeout(() => {
        setMode("login");
        setSuccess("");
      }, 1500);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SWITCH MODE
  // =========================

  const switchMode = (newMode) => {
    setMode(newMode);
    setError("");
    setSuccess("");
  };

  return (
    <div className="authLayout">

      {/* =========================
          LEFT BRAND PANEL
      ========================= */}

      <section className="authBrand">

        <div className="brandContent">

          <div className="brandLogo">
            Project<span>Flow</span>
          </div>

          <div className="brandMain">

            <div className="brandEyebrow">
              PROJECT MANAGEMENT
            </div>

            <h1>
              Turn ideas into
              <br />
              <span>great work.</span>
            </h1>

            <p>
              Plan projects, organize tasks, and
              keep your entire workflow moving
              forward.
            </p>

            <div className="brandFeatures">

              <div className="brandFeature">
                <span className="featureIcon">
                  ✓
                </span>

                <div>
                  <strong>Projects</strong>

                  <small>
                    Keep every project organized
                  </small>
                </div>
              </div>

              <div className="brandFeature">
                <span className="featureIcon">
                  ✓
                </span>

                <div>
                  <strong>Tasks</strong>

                  <small>
                    Turn plans into actionable work
                  </small>
                </div>
              </div>

              <div className="brandFeature">
                <span className="featureIcon">
                  ✓
                </span>

                <div>
                  <strong>Progress</strong>

                  <small>
                    Always know what's moving
                  </small>
                </div>
              </div>

            </div>

          </div>

          <div className="brandFooter">
            Built for focused teams and ambitious builders.
          </div>

        </div>


        {/* ANIMATED BACKGROUND */}

        <div className="brandVisual">

          <div className="glow glowOne" />
          <div className="glow glowTwo" />

          <div className="floatingCard cardOne">

            <span className="miniIcon">
              ✓
            </span>

            <div>
              <strong>
                Project launched
              </strong>

              <small>
                Just now
              </small>
            </div>

          </div>


          <div className="floatingCard cardTwo">

            <div className="progressMini">
              <span />
            </div>

            <strong>
              Project progress
            </strong>

            <small>
              78% complete
            </small>

          </div>


          <div className="orb orbOne" />
          <div className="orb orbTwo" />
          <div className="orb orbThree" />

        </div>

      </section>


      {/* =========================
          RIGHT AUTH PANEL
      ========================= */}

      <section className="authPanel">

        <div className="authBox">

          <div className="mobileLogo">
            Project<span>Flow</span>
          </div>


          {/* =========================
              FORGOT PASSWORD
          ========================= */}

          {mode === "forgot" && (

            <>

              <div className="authHeader">

                <span className="authEyebrow">
                  ACCOUNT RECOVERY
                </span>

                <h2>
                  Reset your password.
                </h2>

                <p>
                  Enter your email and we'll help
                  you recover your account.
                </p>

              </div>


              {error && (
                <div className="authError">
                  {error}
                </div>
              )}


              {success && (
                <div className="authSuccess">
                  {success}
                </div>
              )}


              <form
                className="authForm"
                onSubmit={handleForgotPassword}
              >

                <label>
                  Email

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                </label>


                <button
                  type="submit"
                  className="authSubmit"
                  disabled={loading}
                >
                  {loading
                    ? "Sending..."
                    : "Send reset instructions"}
                </button>

              </form>


              <div className="authSwitch">

                <button
                  type="button"
                  onClick={() =>
                    switchMode("login")
                  }
                >
                  ← Back to sign in
                </button>

              </div>


              <div className="authSecurity">
                <span>⌁</span>
                Secure account recovery
              </div>

            </>

          )}


          {/* =========================
              RESET PASSWORD
          ========================= */}

          {mode === "reset" && (

            <>

              <div className="authHeader">

                <span className="authEyebrow">
                  NEW PASSWORD
                </span>

                <h2>
                  Create a new password.
                </h2>

                <p>
                  Choose a strong password for
                  your ProjectFlow account.
                </p>

              </div>


              {error && (
                <div className="authError">
                  {error}
                </div>
              )}


              {success && (
                <div className="authSuccess">
                  {success}
                </div>
              )}


              <form
                className="authForm"
                onSubmit={handleResetPassword}
              >

                <label>
                  New password

                  <input
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(event) => {
                      setNewPassword(
                        event.target.value
                      );
                      setError("");
                    }}
                    minLength={6}
                    required
                  />

                </label>


                <button
                  type="submit"
                  className="authSubmit"
                  disabled={loading}
                >
                  {loading
                    ? "Resetting..."
                    : "Reset password"}
                </button>

              </form>


              <div className="authSwitch">

                <button
                  type="button"
                  onClick={() =>
                    switchMode("login")
                  }
                >
                  ← Back to sign in
                </button>

              </div>


              <div className="authSecurity">
                <span>⌁</span>
                Secure password reset
              </div>

            </>

          )}


          {/* =========================
              LOGIN / REGISTER
          ========================= */}

          {(mode === "login" ||
            mode === "register") && (

            <>

              <div className="authHeader">

                <span className="authEyebrow">
                  {mode === "login"
                    ? "WELCOME BACK"
                    : "GET STARTED"}
                </span>

                <h2>
                  {mode === "login"
                    ? "Welcome back."
                    : "Create your account."}
                </h2>

                <p>
                  {mode === "login"
                    ? "Sign in to continue to your workspace."
                    : "Create your workspace and start building."}
                </p>

              </div>


              {error && (
                <div className="authError">
                  {error}
                </div>
              )}


              {success && (
                <div className="authSuccess">
                  {success}
                </div>
              )}


              <form
                className="authForm"
                onSubmit={handleSubmit}
              >

                {mode === "register" && (

                  <label>
                    Name

                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />

                  </label>

                )}


                <label>
                  Email

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                </label>


                <label>
                  Password

                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />

                </label>


                {/* FORGOT PASSWORD */}

                {mode === "login" && (

                  <div className="forgotPassword">

                    <button
                      type="button"
                      onClick={() =>
                        switchMode("forgot")
                      }
                    >
                      Forgot password?
                    </button>

                  </div>

                )}


                <button
                  type="submit"
                  className="authSubmit"
                  disabled={loading}
                >
                  {loading
                    ? "Please wait..."
                    : mode === "login"
                    ? "Sign in"
                    : "Create account"}
                </button>

              </form>


              <div className="authSwitch">

                <span>
                  {mode === "login"
                    ? "Don't have an account?"
                    : "Already have an account?"}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    switchMode(
                      mode === "login"
                        ? "register"
                        : "login"
                    )
                  }
                >
                  {mode === "login"
                    ? "Create one"
                    : "Sign in"}
                </button>

              </div>


              <div className="authSecurity">
                <span>⌁</span>
                Secure authentication
              </div>

            </>

          )}

        </div>

      </section>

    </div>
  );
}

export default Auth;
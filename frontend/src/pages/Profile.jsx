import { useState } from "react";
import { changePassword } from "../api/api";

function Profile({ user, onBack }) {
  const [showChangePassword, setShowChangePassword] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChangePassword = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await changePassword(
        currentPassword,
        newPassword
      );

      setSuccess("Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setShowChangePassword(false);
        setSuccess("");
      }, 1200);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profilePage">

      {/* HEADER */}

      <header className="profileNavbar">

        <button
          className="profileBack"
          onClick={onBack}
        >
          ← Back
        </button>

        <div className="profileLogo">
          Project<span>Flow</span>
        </div>

        <div className="profileNavSpacer" />

      </header>


      {/* CONTENT */}

      <main className="profileContent">

        <div className="profileIntro">

          <span className="eyebrow">
            ACCOUNT
          </span>

          <h1>
            Your profile
          </h1>

          <p>
            Manage your account and security settings.
          </p>

        </div>


        {/* PROFILE CARD */}

        <section className="profileCard">

          <div className="profileCardHeader">

            <div className="largeAvatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>

              <h2>
                {user?.name || "User"}
              </h2>

              <p>
                {user?.email || "No email available"}
              </p>

            </div>

          </div>


          <div className="profileDivider" />


          {/* ACCOUNT INFORMATION */}

          <div className="profileSection">

            <span className="profileSectionLabel">
              ACCOUNT INFORMATION
            </span>

            <div className="profileInfoGrid">

              <div className="profileInfoItem">

                <span>
                  Full name
                </span>

                <strong>
                  {user?.name || "—"}
                </strong>

              </div>


              <div className="profileInfoItem">

                <span>
                  Email address
                </span>

                <strong>
                  {user?.email || "—"}
                </strong>

              </div>

            </div>

          </div>


          <div className="profileDivider" />


          {/* SECURITY */}

          <div className="profileSection">

            <span className="profileSectionLabel">
              SECURITY
            </span>

            <div className="securityRow">

              <div>

                <h3>
                  Password
                </h3>

                <p>
                  Keep your account secure with a strong password.
                </p>

              </div>

              <button
                className="secondaryButton"
                onClick={() => {
                  setShowChangePassword(true);
                  setError("");
                  setSuccess("");
                }}
              >
                Change password
              </button>

            </div>

          </div>

        </section>

      </main>


      {/* CHANGE PASSWORD MODAL */}

      {showChangePassword && (

        <div
          className="modalOverlay"
          onClick={() => setShowChangePassword(false)}
        >

          <div
            className="passwordModal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="modalClose"
              onClick={() =>
                setShowChangePassword(false)
              }
            >
              ×
            </button>


            <span className="eyebrow">
              SECURITY
            </span>

            <h2>
              Change your password
            </h2>

            <p className="modalDescription">
              Enter your current password and choose
              a new one.
            </p>


            {error && (
              <div className="profileError">
                {error}
              </div>
            )}


            {success && (
              <div className="profileSuccess">
                {success}
              </div>
            )}


            <form
              className="passwordForm"
              onSubmit={handleChangePassword}
            >

              <label>
                Current password

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(event) =>
                    setCurrentPassword(
                      event.target.value
                    )
                  }
                  required
                />
              </label>


              <label>
                New password

                <input
                  type="password"
                  value={newPassword}
                  onChange={(event) =>
                    setNewPassword(
                      event.target.value
                    )
                  }
                  minLength={6}
                  required
                />
              </label>


              <label>
                Confirm new password

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(
                      event.target.value
                    )
                  }
                  minLength={6}
                  required
                />
              </label>


              <button
                type="submit"
                className="primaryButton passwordSubmit"
                disabled={loading}
              >
                {loading
                  ? "Changing..."
                  : "Change password"}
              </button>

            </form>

          </div>

        </div>

      )}


      <footer className="profileFooter">

        <strong>
          Project<span>Flow</span>
        </strong>

        <span>
          Project management made simple.
        </span>

      </footer>

    </div>
  );
}

export default Profile;
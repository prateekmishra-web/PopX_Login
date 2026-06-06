import React, { useState } from "react";
import "./AuthStyles.css";

export default function AuthButtons() {
  // Navigation state: 'welcome', 'register', 'login', or 'profile'
  const [view, setView] = useState("welcome");

  const [registerData, setRegisterData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "no",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // Stores the active user session data for the profile screen
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Input handlers
  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  // Form submit handlers
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Data:", registerData);
    alert("Account successfully created! Redirecting to login...");
    setView("login");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", loginData);

    // Check if the logging-in email matches the registered email to preserve full details
    if (
      registerData.email &&
      loginData.email.toLowerCase() === registerData.email.toLowerCase()
    ) {
      setLoggedInUser({ ...registerData });
    } else {
      // Fallback if no matching registered data exists
      setLoggedInUser({
        fullName: "Valued Guest",
        email: loginData.email,
        phone: "N/A",
        companyName: "N/A",
        isAgency: "no",
      });
    }

    setView("profile");
  };

  const handleLogout = () => {
    setLoginData({ email: "", password: "" });
    setLoggedInUser(null);
    setView("welcome");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {view === "welcome" && (
          <>
            <div>
              <h1 className="auth-title">Welcome to PopX</h1>
              <p className="auth-subtitle">
                Please choose an option to continue
              </p>
            </div>
            <div className="btn-container">
              <button
                className="btn btn-create"
                onClick={() => setView("register")}
              >
                Account Register
              </button>
              <button
                className="btn btn-login"
                onClick={() => setView("login")}
              >
                Already registered? Log In
              </button>
            </div>
          </>
        )}

        {view === "register" && (
          <>
            <div>
              <h1 className="auth-title">Register your Account on PopX</h1>
              <p className="auth-subtitle">Register to get started</p>
            </div>
            <form className="auth-form" onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  value={registerData.fullName}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={registerData.phone}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={registerData.password}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  className="form-control"
                  value={registerData.companyName}
                  onChange={handleRegisterChange}
                />
              </div>
              <div className="form-group radio-section">
                <label>Are you an agency?</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="isAgency"
                      value="yes"
                      checked={registerData.isAgency === "yes"}
                      onChange={handleRegisterChange}
                    />
                    Yes
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="isAgency"
                      value="no"
                      checked={registerData.isAgency === "no"}
                      onChange={handleRegisterChange}
                    />
                    No
                  </label>
                </div>
              </div>
              <button type="submit" className="btn btn-create">
                Register
              </button>
            </form>
            <span className="back-link" onClick={() => setView("welcome")}>
              Back to Welcome
            </span>
          </>
        )}

        {view === "login" && (
          <>
            <div>
              <h1 className="auth-title">Welcome Back</h1>
              <p className="auth-subtitle">Login to your account</p>
            </div>
            <form className="auth-form" onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-login">
                Log In
              </button>
            </form>
            <span className="back-link" onClick={() => setView("welcome")}>
              Back to Welcome
            </span>
          </>
        )}

        {view === "profile" && loggedInUser && (
          <>
            <div>
              <h1 className="auth-title">
                Welcome Back, {loggedInUser.fullName}
              </h1>
              <h3 className="auth-email">{loggedInUser.email}</h3>
            </div>

            <div className="profile-avatar-container">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
                alt="Profile Avatar"
                className="profile-avatar"
              />
              <span className="profile-badge">Pro</span>
            </div>

            <div className="profile-details">
              <p>
                <strong>Phone:</strong> {loggedInUser.phone}
              </p>
              <p>
                <strong>Company:</strong>{" "}
                {loggedInUser.companyName || "Not Provided"}
              </p>
              <p>
                <strong>Agency Status:</strong>{" "}
                {loggedInUser.isAgency === "yes"
                  ? "Registered Agency"
                  : "Independent / No"}
              </p>
            </div>

            <button className="btn btn-login" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

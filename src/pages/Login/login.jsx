import React, { useState } from "react";
import "./login.css";
import logo from "../../assets/logo1.webp";
import { login, signUp } from "../../firebase";
import loadingGif from "../../assets/loading.gif";

const Login = () => {
  // Firebase state
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const user_auth = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      if (signState === "Sign In") {
        await login(email, password);
      } else {
        await signUp(name, email, password);
      }
    } catch (error) {
      console.error("Authentication error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <img src={logo} alt="Logo" className="logo" />

      <div className="login-form">
        <h1>{signState}</h1>
        <form onSubmit={user_auth}>
          {signState === "Sign Up" && (
            <>
              <label htmlFor="name">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                id="name"
                placeholder="Your name"
                required
              />
            </>
          )}

          <label htmlFor="email">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            id="email"
            placeholder="Email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            id="password"
            placeholder="Password"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={loading ? "loading-btn" : ""}
          >
            {loading ? (
              <img
                src={loadingGif}
                alt="Loading..."
                style={{ height: "20px" }}
              />
            ) : (
              signState
            )}
          </button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" id="remember-me" />
              <label htmlFor="remember-me">Remember Me</label>
            </div>
            <p id="need_help">Need Help?</p>
          </div>
        </form>

        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?
              <span onClick={() => setSignState("Sign Up")}> Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already Have Account?
              <span onClick={() => setSignState("Sign In")}> Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

console.log("Login page rendered");

export default Login;

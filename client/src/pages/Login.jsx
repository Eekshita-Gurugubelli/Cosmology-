import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bgImage from "../assets/log.png";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!email.includes("@")) {
      alert("Email must contain @");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert(
        "Password must contain uppercase, lowercase, number and special character."
      );
      return;
    }

    alert("Login Successful");

    navigate("/modules");
  };

  return (
    <div
      className="login-container"
      style={{
        backgroundImage: `url(${bgImage})`
      }}
    >

      <div className="login-card">

        <h1>Login</h1>

        <p>Welcome back! Please login to continue.</p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

        <div className="bottom-text">

          Don't have an account?

          <Link to="/signup">
            Signup
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;
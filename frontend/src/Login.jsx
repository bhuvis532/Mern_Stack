import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login Form</h2>

        <div className="form-group">
          <input type="email" placeholder="Username" />
          <input type="password" placeholder="Password" />
        </div>

        <div className="forgot-password">
          <a href="#">Forgot Password?</a>
        </div>

        {/* Login button */}
        <button
          className="login-button"
          onClick={() => navigate("/home")}
        >
          Login
        </button>
<br/>
<br/>
        <p className="signup-text">
          Don't have an account?{" "}
          <span
            style={{ color: "purple", cursor: "pointer" }}
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;
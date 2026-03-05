import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {

  const navigate = useNavigate();

  return (
    <div className="signin-container">
      <div className="signin-box">

        <h2 className="signin-title">Sign Up</h2>

        <div className="form-group">
          <input type="email" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <input type="number" placeholder="mobilenumber"/>
        </div>

        <button
          className="sign-button"
          onClick={() => navigate("/home")}
        >
          Sign Up
        </button>

<br/>
<br/>
        <p className="login-text">
          Already  have an account?{" "}
          <span
            style={{ color: "purple", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>


      </div>
    </div>
  );
}

export default Signup;
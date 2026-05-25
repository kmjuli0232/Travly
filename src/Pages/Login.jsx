import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const changeValue = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const submitLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please register first");
      navigate("/register");
      return;
    }

    if (login.email !== user.email || login.password !== user.password) {
      alert("Invalid email or password");
      navigate("/register");
      return;
    }

    localStorage.setItem("loggedIn", true);
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert(`Welcome ${user.name}`);
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submitLogin}>
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={changeValue}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={changeValue}
        />

        <button type="submit">Login</button>

        {/* REGISTER LINK */}
        <p className="register-text">
          New user?{" "}
          <Link to="/register" className="register-link">
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;

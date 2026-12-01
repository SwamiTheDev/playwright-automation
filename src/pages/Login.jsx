import { useState } from "react";
import { useNavigate } from "react-router-dom";

const VALID_USER = "user123";
const VALID_PASS = "123456";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState(
    localStorage.getItem("rememberedUser") || "",
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    !!localStorage.getItem("rememberedUser"),
  );
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Username and password required");
      return;
    }

    if (username !== VALID_USER || password !== VALID_PASS) {
      setError("Invalid credentials");
      return;
    }

    if (rememberMe) {
      localStorage.setItem("rememberedUser", username);
    } else {
      localStorage.removeItem("rememberedUser");
    }

    setError("");
    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <label htmlFor="username">Username</label>
      <input
        id="username"
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <input
        id="showPassword"
        type="checkbox"
        checked={showPassword}
        onChange={(e) => setShowPassword(e.target.checked)}
      />
      <label htmlFor="showPassword">Show password</label>
      <br />

      <input
        id="remember"
        type="checkbox"
        checked={rememberMe}
        onChange={(e) => setRememberMe(e.target.checked)}
      />
      <label htmlFor="remember">Remember me</label>
      <br />

      {error && <p role="alert">{error}</p>}

      <button type="submit">Login</button>
    </form>
  );
}

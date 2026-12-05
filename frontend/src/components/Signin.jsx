import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signin.css";

export default function Sigin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Email aur password dono bharein.");
      return;
    }

    // Demo login: sign in ke baad website kholta hai.
    sessionStorage.setItem("isLoggedIn", "true");
    navigate("/", { replace: true });
  }

  return (
    <main className="signin-page">
      <form className="signin-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p>Apne MILKY WAY account mein sign in karein.</p>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          required
        />

        <button type="submit">Sign In</button>
      </form>
    </main>
  );
}
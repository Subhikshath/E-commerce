import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../lib/api";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("auth_user", JSON.stringify(data.user));
      await login(email, password);
      navigate("/home", { replace: true });
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <section id="form-details">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        <input type="email" placeholder="E-mail" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <button className="normal" type="submit">Login</button>
        <p style={{ marginTop: 10 }}>No account? <Link to="/register">Register</Link></p>
      </form>
    </section>
  );
}

export default Login;



import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      localStorage.setItem("has_registered", "true");
      navigate("/login", { replace: true });
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <section id="form-details">
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button className="normal" type="submit">Create Account</button>
        <p style={{ marginTop: 10 }}>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}

export default Register;



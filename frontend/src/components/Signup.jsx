import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const { signup, loading } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password)
      return setError("All fields required");

    const res = await signup(form.name, form.email, form.password);
    if (res.success) navigate("/dashboard");
    else setError(res.message);
  };

  return (
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}
    >
      <form
        style={{
          background: "#fff",
          padding: "30px",
          width: "350px",
          borderRadius: "8px",
        }}
        onSubmit={handleSubmit}
      >
        <h2>Signup</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          placeholder="Name"
          style={{ width: "100%", margin: "10px 0", padding: "8px" }}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          style={{ width: "100%", margin: "10px 0", padding: "8px" }}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", margin: "10px 0", padding: "8px" }}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          disabled={loading}
          style={{
            width: "100%",
            background: "#4f46e5",
            color: "#fff",
            padding: "10px",
            border: "none",
          }}
        >
          {loading ? "Loading..." : "Signup"}
        </button>

        <p>
          Already have account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

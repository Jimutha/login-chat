import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user, updateProfile, deleteAccount } = useContext(AuthContext);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(user);
  const [message, setMessage] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await updateProfile(form);
    if (res.success) setMessage("Profile updated successfully");
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure?")) {
      await deleteAccount(user._id);
      window.location.href = "/login";
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Welcome {user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      <button
        onClick={() => setEdit(!edit)}
        style={{
          background: "#4f46e5",
          color: "#fff",
          padding: "8px",
          border: "none",
        }}
      >
        Edit Profile
      </button>

      {edit && (
        <form onSubmit={handleUpdate} style={{ marginTop: "20px" }}>
          {message && <p style={{ color: "green" }}>{message}</p>}

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ display: "block", margin: "10px 0", padding: "8px" }}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ display: "block", margin: "10px 0", padding: "8px" }}
          />

          <input
            type="password"
            placeholder="New Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={{ display: "block", margin: "10px 0", padding: "8px" }}
          />

          <button
            style={{
              background: "#4f46e5",
              color: "#fff",
              padding: "8px",
              border: "none",
            }}
          >
            Update
          </button>
        </form>
      )}

      <button
        onClick={handleDelete}
        style={{
          marginTop: "20px",
          background: "#ef4444",
          color: "#fff",
          padding: "8px",
          border: "none",
        }}
      >
        Delete Account
      </button>
    </div>
  );
}

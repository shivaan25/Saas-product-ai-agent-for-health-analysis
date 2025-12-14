import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/upload">Upload</Link> |{" "}
      <button onClick={logout}>Logout</button>
    </div>
  );
}

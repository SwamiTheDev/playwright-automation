import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, you are logged in!</p>
      <button onClick={() => navigate("/login")}>Logout</button>
    </div>
  );
}

import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      try {
        const token= localStorage.getItem("token")
        await axios.get("http://localhost:5000/api/verify-token", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } catch {
        localStorage.removeItem("token");
        navigate("/login");
      }
    };
    verify();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="home-container">
      <div className="home-card">
        <h2>Welcome 👋</h2>
        <p>You are successfully logged in.</p>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

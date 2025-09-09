import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasAccount = !!localStorage.getItem("has_registered");
      navigate(hasAccount ? "/login" : "/register", { replace: true });
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#f3f6ff" }}>
      <img src="/images/ecom-logo.svg" alt="logo" style={{ height: 120 }} />
    </div>
  );
}

export default Splash;



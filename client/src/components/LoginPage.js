import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import "../css/LoginPage.css";

function LoginPage() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      alert("登入失敗，請再試一次");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Molting</h1>
        <p className="login-subtitle">AI 專案管理工具</p>
        <button className="google-login-btn" onClick={handleGoogleLogin}>
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="google-icon"
          />
          使用 Google 帳號登入
        </button>
      </div>
    </div>
  );
}

export default LoginPage;

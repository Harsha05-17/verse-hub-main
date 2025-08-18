import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useAuthGuard() {
  const navigate = useNavigate();
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [navigate]);
}

export function usePreventAuthPages() {
  const navigate = useNavigate();
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [navigate]);
}

export function logout() {
  localStorage.removeItem("isAuthenticated");
  localStorage.removeItem("role");
  window.location.href = "/login";
}

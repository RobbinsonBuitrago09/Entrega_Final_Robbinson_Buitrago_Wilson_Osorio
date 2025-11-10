import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useRedirectMessage(message, path = "/admin", delay = 1500) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => navigate(path), delay);
    return () => clearTimeout(timer); // ✅ limpia el temporizador al desmontar
  }, [message, navigate, path, delay]);
}

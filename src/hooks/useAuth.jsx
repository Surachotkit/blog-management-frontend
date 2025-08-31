import { useState } from "react";

function useAuth() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("token");
    console.log("🚀 ~ useAuth ~ savedUser:", savedUser)
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
    console.log("🚀 ~ login ~ userData:", userData)
    localStorage.setItem("token", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return { user, login, logout };
}

export default useAuth;
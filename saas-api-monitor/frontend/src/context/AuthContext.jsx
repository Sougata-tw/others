import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const { data } = await axios.post("/api/auth/login", {
      email,
      password,
    });
    console.log("After login ",data);
    
    setUser(data.user);
    localStorage.setItem("token", data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  const logout = () => {
    console.log("Log out called");
    
    // Clear all localStorage items
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    
    // Redirect to login page
    window.location.href = "/login";
  };
  useEffect(() => {
    console.log("User ",user);
    
  }, [user]);
  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

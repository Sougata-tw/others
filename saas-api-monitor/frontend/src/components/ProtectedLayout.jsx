import { useContext } from "react";
import Navbar from "./Navbar";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
export default function ProtectedLayout({ children }) {
  const { user } = useContext(AuthContext);
  // if (!user) {
  //   localStorage.removeItem("token");
  //   return <Navigate to="/login" />;
  // }
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" />;
  }
  return (
    <div className="min-h-screen bg-gray-100">
         
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">{children}</div>
      
    </div>
  );
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Billing from "./pages/Billing";
import ApiKeys from "./pages/ApiKeys";
import ProtectedLayout from "./components/ProtectedLayout";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedLayout>
                
                <Dashboard />
              </ProtectedLayout>
            }
          />

          <Route
            path="/billing"
            element={
              <ProtectedLayout>
                <Billing />
              </ProtectedLayout>
            }
          />

          <Route
            path="/keysApi"
            element={
              <ProtectedLayout>

                <ApiKeys />
              </ProtectedLayout>
            }
          />

          <Route path="*" element={<Login />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

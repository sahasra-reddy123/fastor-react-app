import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import RestaurantList from "./pages/RestaurantList";
import RestaurantDetail from "./pages/RestaurantDetail";

const App = () => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/list" element={isAuthenticated ? <RestaurantList /> : <Navigate to="/login" />} />
        <Route path="/detail/:id" element={isAuthenticated ? <RestaurantDetail /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;

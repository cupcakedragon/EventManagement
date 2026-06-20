import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Success from "./pages/Success";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";

function App() {
return ( <BrowserRouter> <Routes>
<Route path="/" element={<Home />} />
<Route path="/services" element={<Services />} />
<Route path="/booking" element={<Booking />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/success" element={<Success />} />
<Route path="/admin-dashboard" element={<AdminDashboard />} />
<Route path="/profile" element={<Profile />} /> </Routes> </BrowserRouter>
);
}

export default App;

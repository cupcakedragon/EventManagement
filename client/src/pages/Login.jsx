import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Login() {
const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleClientLogin = () => {
if (email.trim() === "" || password.trim() === "") {
alert("Please enter Email and Password");
return;
}



const clientData = {
  name: email.split("@")[0], 
  email: email,
};

localStorage.setItem(
  "clientUser",
  JSON.stringify(clientData)
);

alert("Client Login Successful");
navigate("/profile");


};

const handleAdminLogin = () => {
if (email.trim() === "" || password.trim() === "") {
alert("Please enter Admin Email and Password");
return;
}


// Optional admin credential check
/*
if (
  email.trim() !== "admin@eliteevents.com" ||
  password.trim() !== "admin123"
) {
  alert("Invalid Admin Credentials");
  return;
}
*/

alert("Admin Login Successful");
navigate("/admin-dashboard");


};

return (
<> <Navbar />


  <div
    className="container-fluid"
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1511578314322-379afb476865?w=1600')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="row justify-content-center align-items-center min-vh-100">
      <div className="col-md-5">
        <div className="card shadow-lg border-0">
          <div className="card-body p-5">
            <div className="text-center mb-4">
              <h1 className="fw-bold">Elite Event Management</h1>
              <p className="text-muted">Client / Admin Login</p>
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="btn btn-warning w-100 mb-3"
              onClick={handleClientLogin}
            >
              Client Login
            </button>

            <button
              type="button"
              className="btn btn-dark w-100"
              onClick={handleAdminLogin}
            >
              Admin Login
            </button>

            <hr />

            <div className="text-center">
              <p>Don't have an account?</p>
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </div>

            <div className="mt-3 text-center">
              <small className="text-muted">
                Client login → Profile page
                <br />
                Admin login → Admin dashboard
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</>


);
}

export default Login;

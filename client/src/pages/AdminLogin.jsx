import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AdminLogin() {
const navigate = useNavigate();

const handleLogin = (e) => {
e.preventDefault();


alert("Admin Login Successful");

navigate("/admin-dashboard");


};

return (
<> <Navbar />

  <div className="container mt-5">
    <div className="row justify-content-center">

      <div className="col-md-6">

        <div className="card shadow p-5">

          <h2 className="text-center mb-4">
            Admin Login
          </h2>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Admin Email"
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Admin Password"
            />

            <button
              type="submit"
              className="btn btn-dark w-100"
            >
              Login
            </button>

          </form>

        </div>

      </div>

    </div>
  </div>
</>


);
}

export default AdminLogin;


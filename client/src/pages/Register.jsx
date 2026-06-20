import Navbar from "../components/Navbar";

function Register() {
const handleRegister = () => {
alert("Registration Successful");


window.location.href = "/login";


};

return (
<> <Navbar />


  <div className="container mt-5">
    <div className="card p-5 shadow">

      <h2 className="text-center mb-4">
        Create Account
      </h2>

      <input
        className="form-control mb-3"
        placeholder="Full Name"
      />

      <input
        className="form-control mb-3"
        placeholder="Email"
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
      />

      <button
        className="btn btn-warning"
        onClick={handleRegister}
      >
        Register
      </button>

    </div>
  </div>
</>


);
}

export default Register;

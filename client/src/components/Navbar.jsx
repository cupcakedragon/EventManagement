import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Elite Events
        </Link>

        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/services">Services</Link>
          <Link className="nav-link" to="/booking">Booking</Link>
          <Link className="nav-link" to="/login">Login</Link>
         
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
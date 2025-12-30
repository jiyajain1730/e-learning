import { getAuth, signOut } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";

export default function AdminHeader() {
  const nav = useNavigate();
  const auth = getAuth();

  // State to manage the mobile menu visibility
  const [mobileOpen, setMobileOpen] = useState(false);

  // Handle logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logout Successfully");
      nav('/'); // redirect to the home page after logout
    } catch (error) {
      console.log("Error signing out: ", error);
    }
  };

  // Toggle mobile navigation
  const toggleMobileNav = () => {
    setMobileOpen(!mobileOpen); // Toggle mobile menu open state
  };

  return (
    <>
      {/* ======= Header ======= */}
      <header id="header" className="fixed-top">
        <div className="container d-flex align-items-center">
          <h1 className="logo me-auto">
            <Link to="indexe.html">Mentor</Link>
          </h1>

          {/* Navbar */}
          <nav id="navbar" className={`navbar order-last order-lg-0 ${mobileOpen ? "navbar-mobile" : ""}`}>
            <ul>
              <li>
                <Link to={"/admin"} className="active">
                  Dashboard
                </Link>
              </li>
            
               
                
                  <li>
                    <Link to={"/admin/add-course"}>Add</Link>
                  </li>
                  <li>
                    <Link to="/admin/manage-course">Manage</Link>
                  </li>
            
              

              <li>
                <Link to={"/admin/manage-queries"}>Manage Queries</Link>
              </li>
              <li>
                <Link to={"/admin/view-booking"}>View Booking</Link>
              </li>
              <li>
                <button className="btn btn-success ms-4" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </ul>

            {/* MOBILE TOGGLE ICON */}
            <i
              className={`bi mobile-nav-toggle ${mobileOpen ? "bi-x" : "bi-list"}`}
              onClick={toggleMobileNav}
            />
          </nav>
          {/* End Navbar */}
        </div>
      </header>
      {/* End Header */}
    </>
  );
}
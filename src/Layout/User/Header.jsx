import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Header() {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); // State for managing dropdown visibility

  const auth = getAuth();
  const nav = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logout Successfully");
      nav("/");
      setUser(null);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleMobileNav = () => {
    setMobileOpen(!mobileOpen);
    setDropdownOpen(false); // Close dropdown if mobile menu is opened
  };

  const toggleDropdown = (e) => {
    e.stopPropagation(); // Prevent the mobile nav toggle from closing the dropdown
    setDropdownOpen(!dropdownOpen); // Toggle dropdown visibility
  };

  // Close dropdown if clicked outside (for better UX)
  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdown = document.querySelector(".dropdown");
      if (dropdown && !dropdown.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header id="header" className="fixed-top">
        <div className="container d-flex align-items-center">
          <h1 className="logo me-auto">
            <Link to="/">Knowledge Hub</Link>
          </h1>

          <nav
            id="navbar"
            className={`navbar order-last order-lg-0 ${mobileOpen ? "navbar-mobile" : ""}`}
          >
            <ul>
              <li>
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={() => setMobileOpen(false)}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/courses" onClick={() => setMobileOpen(false)}>
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  Contact
                </Link>
              </li>

              {user ? (
                <>
                  <li>
                    <Link to="/track-booking" onClick={() => setMobileOpen(false)}>
                      Track Booking
                    </Link>
                  </li>
                  <li>
                    <button className="btn btn-success ms-lg-3" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/register" onClick={() => setMobileOpen(false)}>
                      Register
                    </Link>
                  </li>
                   <li>
                    <Link to="/adminlogin" onClick={() => setMobileOpen(false)}>
                      Admin login
                    </Link>
                  </li>
                   <li>
                    <Link to="/login" onClick={() => setMobileOpen(false)}>
                      User login
                    </Link>
                  </li>

                  
                  
                </>
              )}
            </ul>

            {/* MOBILE TOGGLE ICON */}
            <i
              className={`bi mobile-nav-toggle ${mobileOpen ? "bi-x" : "bi-list"}`}
              onClick={toggleMobileNav}
            ></i>
          </nav>
        </div>
      </header>
    </>
  );
}
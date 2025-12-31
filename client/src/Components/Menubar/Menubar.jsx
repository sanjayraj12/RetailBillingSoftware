import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../Context/AppContext";
import assets from "../../assets/assets.js";

function Menubar() {
  const navigate = useNavigate();
  const { setAuthData } = useContext(AppContext);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setAuthData(null, null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-2">
      <Link className="navbar-brand" to="#">
        <img
          src="https://cdn-icons-png.flaticon.com/512/9552/9552289.png"
          alt="Logo"
          height="40"
        />
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse p-2" id="navbarNav">
        {/* LEFT MENU */}
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link" to="/dashboard">
              DashBoard
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/explore">
              Explore
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/items">
              Manage Items
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/category">
              Manage Categories
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/user">
              Manage Users
            </Link>
          </li>

           <li className="nav-item">
            <Link className="nav-link" to="/orders">
              Order History
            </Link>
          </li>

        </ul>

        {/* RIGHT DROPDOWN */}
        <ul className="navbar-nav ms-auto me-3 me-lg-4">
          <li className="nav-item dropdown">
            <button
              className="nav-link dropdown-toggle bg-transparent border-0"
              id="navbarDropdown"
              data-bs-toggle="dropdown"
            >
              <img src={assets.profile} height={32} width={32} alt="profile" />
            </button>

            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
              <li>
                <button className="dropdown-item">Settings</button>
              </li>

              <li>
                <button className="dropdown-item">Activity Log</button>
              </li>

              <li>
                <hr className="dropdown-divider" />
              </li>

              <li>
                <button className="dropdown-item" onClick={logout}>
                  Logout
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Menubar;

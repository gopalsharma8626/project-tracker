import { useContext, useState, useRef, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import "./Navbar.css";

const Navbar = () => {
  const { users, activeUser, setActiveUser } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleUserChange = (id) => {
    const selected = users.find((u) => u.id === id);
    setActiveUser(selected);
    setOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1 className="logo">Project Tracker</h1>
      </div>

      <div className="navbar-right" ref={dropdownRef}>
        <div className="user-box" onClick={() => setOpen(!open)}>
          <div className="user-avatar">
            {activeUser.name.charAt(0).toUpperCase()}
          </div>

          <div className="user-info">
            <span className="user-name">{activeUser.name}</span>
            <span className="user-role">{activeUser.role}</span>
          </div>
        </div>

        {open && (
          <div className="user-dropdown">
            {users.map((user) => (
              <div
                key={user.id}
                className="dropdown-item"
                onClick={() => handleUserChange(user.id)}
              >
                <span className="dropdown-name">{user.name}</span>
                <span className="dropdown-role">{user.role}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

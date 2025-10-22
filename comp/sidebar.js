import React, { useState } from "react";
import "./sidebar.css";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <ul>
          <li><a href="#details">Details</a></li>
          <li><a href="#benefits">Benefits</a></li>
          <li><a href="#eligibility">Eligibility</a></li>
          <li><a href="#application-process">Application Process</a></li>
          <li><a href="#faq">Frequently Asked Questions</a></li>
        </ul>
      </div>

      {/* Hamburger Button for Mobile */}
      <div className="hamburger-menu" onClick={toggleSidebar}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </div>
  );
}

export default Sidebar;

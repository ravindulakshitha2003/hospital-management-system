import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Hospital } from 'lucide-react';
import '../styles/Navigation.css';

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <Hospital className="nav-icon" />
          <span>MediHub</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <X /> : <Menu />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/" className="nav-links" onClick={() => setIsOpen(false)}>
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/patients" className="nav-links" onClick={() => setIsOpen(false)}>
              Patients
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/doctors" className="nav-links" onClick={() => setIsOpen(false)}>
              Doctors
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/appointments" className="nav-links" onClick={() => setIsOpen(false)}>
              Appointments
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/departments" className="nav-links" onClick={() => setIsOpen(false)}>
              Departments
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-links" onClick={() => setIsOpen(false)}>
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logoimage from "../../assets/infycode-final-logo4-1.png";
import logoimage1 from "../../assets/color-logo-3.jpeg";

const mobileBreakpoint = 1024;

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const navPanelRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    document.body.classList.toggle("mobile-nav-open", mobileMenuOpen);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("mobile-nav-open");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > mobileBreakpoint) {
        setMobileMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }

    const closeMenu = () => {
      setMobileMenuOpen(false);
      setOpenMobileDropdown(null);
    };

    const handleOutsideIntent = (event) => {
      const panel = navPanelRef.current;
      const toggle = toggleButtonRef.current;
      const target = event.target;

      if (panel?.contains(target) || toggle?.contains(target)) {
        return;
      }

      closeMenu();
    };

    document.addEventListener("pointerdown", handleOutsideIntent, true);
    document.addEventListener("touchmove", handleOutsideIntent, true);
    window.addEventListener("wheel", closeMenu, { passive: true });
    window.addEventListener("scroll", closeMenu, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", handleOutsideIntent, true);
      document.removeEventListener("touchmove", handleOutsideIntent, true);
      window.removeEventListener("wheel", closeMenu);
      window.removeEventListener("scroll", closeMenu);
    };
  }, [mobileMenuOpen]);

  const handleCoursesClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("courses")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      return;
    }

    document.getElementById("courses")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  };

  const handleDropdownTrigger = (key, desktopHandler) => (e) => {
    if (window.innerWidth <= mobileBreakpoint) {
      e.preventDefault();
      setOpenMobileDropdown((prev) => (prev === key ? null : key));
      return;
    }

    desktopHandler?.(e);
  };

  const renderDropdownClass = (key) =>
    `dropdown ${openMobileDropdown === key ? "mobile-dropdown-open" : ""}`;

  return (
    <div className={sticky ? "header sticky" : "header"}>
      <nav className="navbar">
        <Link
          to="/"
          className="logo"
          onClick={() => {
            closeMobileMenu();
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <img src={logoimage} alt="Infycode logo" />
          <div className="logo-text">
            <img src={logoimage1} alt="Infycode wordmark" />
          </div>
        </Link>

        <button
          ref={toggleButtonRef}
          className="mobile-menu-toggle"
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <ul
          ref={navPanelRef}
          className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}
        >
          <div className="mobile-nav-intro">
            <p className="mobile-nav-eyebrow">Explore Infycode</p>
            <p className="mobile-nav-copy">Courses, training tracks, and career support designed to work across every screen.</p>
          </div>

          <div className="nav-center">
            <li>
              <NavLink
                to="/"
                onClick={closeMobileMenu}
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
              >
                <span>Home</span>
              </NavLink>
            </li>

            <li className={renderDropdownClass("courses")}>
              <button
                type="button"
                onClick={handleDropdownTrigger("courses", handleCoursesClick)}
                className={location.pathname.startsWith("/courses") ? "nav-link active-link" : "nav-link"}
                aria-expanded={openMobileDropdown === "courses"}
                aria-haspopup="true"
              >
                <span>Courses</span>
                <ChevronDown size={16} className="nav-caret" />
              </button>
              <ul className="dropdown-menu">
                <li><NavLink to="/courses/popular" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Popular</NavLink></li>
                <li><NavLink to="/courses/trending" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Trending</NavLink></li>
                <li><a href="/#courses" onClick={handleCoursesClick} className="nav-link">All Courses</a></li>
              </ul>
            </li>

            <li>
              <NavLink
                to="/video-courses"
                onClick={closeMobileMenu}
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
              >
                <span>Video Courses</span>
              </NavLink>
            </li>

            <li className={renderDropdownClass("trainings")}>
              <button
                type="button"
                onClick={handleDropdownTrigger("trainings")}
                className={location.pathname.startsWith("/trainings") ? "nav-link active-link" : "nav-link"}
                aria-expanded={openMobileDropdown === "trainings"}
                aria-haspopup="true"
              >
                <span>Trainings</span>
                <ChevronDown size={16} className="nav-caret" />
              </button>
              <ul className="dropdown-menu">
                <li><NavLink to="/trainings/corporate" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Corporate</NavLink></li>
                <li><NavLink to="/trainings/institutional" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Institutional</NavLink></li>
              </ul>
            </li>

            <li className={renderDropdownClass("resources")}>
              <button
                type="button"
                onClick={handleDropdownTrigger("resources")}
                className={location.pathname.startsWith("/resources") ? "nav-link active-link" : "nav-link"}
                aria-expanded={openMobileDropdown === "resources"}
                aria-haspopup="true"
              >
                <span>Resources</span>
                <ChevronDown size={16} className="nav-caret" />
              </button>
              <ul className="dropdown-menu">
                <li><NavLink to="/resources/articles" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Articles</NavLink></li>
                <li><NavLink to="/resources/ebooks" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>eBooks</NavLink></li>
              </ul>
            </li>

            <li className={renderDropdownClass("discover")}>
              <button
                type="button"
                onClick={handleDropdownTrigger("discover")}
                className={location.pathname === "/contact" || location.pathname === "/about" || location.pathname === "/gallery" || location.pathname === "/launch-event" ? "nav-link active-link" : "nav-link"}
                aria-expanded={openMobileDropdown === "discover"}
                aria-haspopup="true"
              >
                <span>Discover</span>
                <ChevronDown size={16} className="nav-caret" />
              </button>
              <ul className="dropdown-menu">
                <li><NavLink to="/contact" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Contact Us</NavLink></li>
                <li><NavLink to="/about" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>About Us</NavLink></li>
                <li><NavLink to="/gallery" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Gallery</NavLink></li>
                <li><NavLink to="/launch-event" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}>Launch Event</NavLink></li>
              </ul>
            </li>
          </div>

          <li className="nav-right">
            <div className="right-group">
              <NavLink to="/become-trainer" onClick={closeMobileMenu} className="nav-btn-trainer">
                <span>Become a Trainer</span>
              </NavLink>

              <div className="nav-auth-group">
                <NavLink to="/register" onClick={closeMobileMenu} className="auth-nav-link">Sign Up</NavLink>
                <span className="auth-divider">/</span>
                <NavLink to="/login" onClick={closeMobileMenu} className="auth-nav-link">Login</NavLink>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      <div
        className={`mobile-nav-backdrop ${mobileMenuOpen ? "visible" : ""}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />
    </div>
  );
}

export default Navbar;

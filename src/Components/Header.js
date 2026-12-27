import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { socialMediaUrl } from "../Details";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/technologies" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const { linkdein, github, instagram } = socialMediaUrl;

  const toggleClass = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <header className="container mx-auto md:flex justify-between py-2 max-width">
      <div className="flex justify-between items-center py-2 md:py-10">
        <NavLink to="/" onClick={() => setIsOpen(false)}>
          <span className="text-2xl font-bold tracking-tight text-gradient">
            Prince Rahi
          </span>
        </NavLink>
        <div onClick={toggleClass} className="cursor-pointer md:hidden">
          <svg
            className="stroke-dark-heading dark:stroke-white"
            width="25"
            height="20"
            viewBox="0 0 16 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.4375 1.3125H14.5625M1.4375 11.3125H14.5625M1.4375 6.3125H14.5625"
              strokeWidth="1.875"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <nav
        className={`${
          !isOpen ? "hidden" : null
        } text-center md:flex justify-between items-center`}
      >
        <ul className="font-medium flex flex-col md:flex-row items-center gap-2 md:gap-1 md:mr-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`nav-link ${isActive(item.path) ? "nav-active" : ""}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2 md:pt-0 md:ml-3">
            <a
              href="/resume.pdf"
              download="Prince_Rahi_Resume.pdf"
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-sky-500 to-purple-600 text-white hover:opacity-90 transition-opacity"
            >
              Resume
            </a>
          </li>
        </ul>

        <ul className="flex justify-evenly items-center my-5 md:my-0 md:space-x-4 md:mr-5 text-sm font-medium">
          {linkdein && (
            <li>
              <a
                href={linkdein}
                target="_blank"
                rel="noreferrer noopener"
                className="social-neon"
              >
                LinkedIn
              </a>
            </li>
          )}
          {github && (
            <li>
              <a
                href={github}
                target="_blank"
                rel="noreferrer noopener"
                className="social-neon"
              >
                GitHub
              </a>
            </li>
          )}
          {instagram && (
            <li>
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="social-neon"
              >
                Instagram
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;

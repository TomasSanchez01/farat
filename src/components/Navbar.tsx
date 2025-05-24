import { Link, useLocation } from "react-router-dom";
import { useState, useRef } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navItems = [
    { path: "/", label: "Inicio" },
    { path: "/nosotros", label: "Nosotros" },
    { path: "/contacto", label: "Contacto" },
  ];

  const productLinks = [
    { path: "/Cocina4hornallas", label: "Cocina 4 Hornallas" },
    { path: "/productos/multiple-eco", label: "Multiple ECO" },
    { path: "/productos/multiple-fun", label: "Multiple FUN" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-950 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 h-[90px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <img
            src="/Logo.png"
            alt="Grupo FARAT Logo"
            className="h-28 md:h-36 md:mt-4 w-auto object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 items-center">
          {/* Inicio */}
          <li>
            <Link
              to="/"
              className={`capitalize text-sm font-medium tracking-wide transition-all duration-200 border-b-2 ${
                pathname === "/"
                  ? "text-white border-[#40AEEF]"
                  : "text-white/70 border-transparent hover:text-white hover:border-[#40AEEF]"
              }`}
            >
              Inicio
            </Link>
          </li>

          {/* Productos segundo */}
          <li
            className="relative"
            onMouseEnter={() => {
              if (closeTimeout.current) clearTimeout(closeTimeout.current);
              setProductsOpen(true);
            }}
            onMouseLeave={() => {
              closeTimeout.current = setTimeout(
                () => setProductsOpen(false),
                350
              );
            }}
          >
            <button className="capitalize text-sm font-medium tracking-wide text-white/70 border-transparent border-b-2 transition-all group-hover:text-white group-hover:border-[#40AEEF]">
              Productos
            </button>
            <ul
              className={`absolute top-full left-0 bg-[#1C1C1C] border border-white/10 shadow-md rounded-md mt-2 w-52 z-50 transition-opacity duration-200 ${
                productsOpen ? "block opacity-100" : "hidden opacity-0"
              }`}
            >
              {productLinks.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="block px-4 py-2 text-sm text-white hover:bg-[#2A2A2A]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* Resto de items */}
          {navItems
            .filter((item) => item.path !== "/")
            .map(({ path, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={`capitalize text-sm font-medium tracking-wide transition-all duration-200 border-b-2 ${
                    pathname === path
                      ? "text-white border-[#40AEEF]"
                      : "text-white/70 border-transparent hover:text-white hover:border-[#40AEEF]"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
        </ul>

        {/* Mobile button */}
        <button
          className="text-white text-2xl md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#1C1C1C] px-6 pb-6">
          <ul className="flex flex-col space-y-4">
            {/* Inicio */}
            <li>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className={`block capitalize text-sm font-medium tracking-wide border-b py-2 transition ${
                  pathname === "/"
                    ? "text-white border-[#40AEEF]"
                    : "text-white/70 border-transparent hover:text-white hover:border-[#40AEEF]"
                }`}
              >
                Inicio
              </Link>
            </li>

            {/* Productos segundo */}
            <li>
              <button
                onClick={() => setSubOpen(!subOpen)}
                className="block capitalize text-sm font-medium tracking-wide border-b py-4 text-white/70 hover:text-white hover:border-[#40AEEF] transition w-full text-left"
              >
                Productos
              </button>
              {subOpen && (
                <ul className="pl-4 border-l border-white/10 mt-2 space-y-2">
                  {productLinks.map(({ path, label }) => (
                    <li key={path}>
                      <Link
                        to={path}
                        onClick={() => setOpen(false)}
                        className="block text-sm text-white hover:text-[#40AEEF]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* Resto de items */}
            {navItems
              .filter((item) => item.path !== "/")
              .map(({ path, label }) => (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setOpen(false)}
                    className={`block capitalize text-sm font-medium tracking-wide border-b py-2 transition ${
                      pathname === path
                        ? "text-white border-[#40AEEF]"
                        : "text-white/70 border-transparent hover:text-white hover:border-[#40AEEF]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

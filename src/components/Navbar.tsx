import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Inicio" },
    { path: "/nosotros", label: "Nosotros" },
    { path: "/productos", label: "Productos" },
    { path: "/profesional", label: "Línea Profesional" },
    { path: "/arquitectura", label: "Línea Arquitectura" },
    { path: "/contacto", label: "Contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black z-50">
      <div className="max-w-7xl mx-auto px-6 h-[90px] flex items-center justify-between">
        {/* Logo */}
        <div className="text-white text-xl font-semibold tracking-tight">Fábrica</div>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-8">
          {navItems.map(({ path, label }) => (
            <li key={path}>
              <Link
                to={path}
                className={`capitalize text-[15px] tracking-wide pb-1 transition-all duration-200 border-b-2 ${
                  pathname === path
                    ? "text-white border-white"
                    : "text-white/70 border-transparent hover:text-white"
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

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-black px-6 pb-6">
          <ul className="flex flex-col space-y-4">
            {navItems.map(({ path, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  onClick={() => setOpen(false)}
                  className={`block capitalize text-[15px] tracking-wide border-b py-2 transition ${
                    pathname === path
                      ? "text-white border-white"
                      : "text-white/70 border-transparent hover:text-white"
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

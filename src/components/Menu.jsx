import { useState } from "react";

const Menu = ({ items, position = "left" }) => {
  return (
    <nav className="hidden md:flex gap-8">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="text-gray-700 hover:text-[#2780da] font-medium transition-colors duration-200"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};

export const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "#about" },
    { label: "Serviços", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
  ];

  return (
    <>
      {/* Botão hamburguer para mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex flex-col gap-1.5 p-2"
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-0.5 bg-gray-800 transition-transform ${
            isOpen ? "rotate-45 translate-y-2" : ""
          }`}
        ></span>
        <span
          className={`block w-6 h-0.5 bg-gray-800 transition-opacity ${
            isOpen ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block w-6 h-0.5 bg-gray-800 transition-transform ${
            isOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        ></span>
      </button>

      {/* Menu mobile */}
      {isOpen && (
        <nav className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden z-50">
          <div className="flex flex-col py-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#2780da] font-medium transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </>
  );
};

export default Menu;

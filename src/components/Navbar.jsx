import Menu, { MobileMenu } from "./Menu";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const leftMenuItems = [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "#about" },
  ];

  const rightMenuItems = [
    { label: "Serviços", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto py-0 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between md:justify-center md:gap-16 relative">
          {/* Menu Mobile */}
          <MobileMenu />

          {/* Menu Esquerdo - Desktop */}
          <div className="hidden md:block">
            <Menu items={leftMenuItems} position="left" />
          </div>

          {/* Logo Centralizado */}
          <div className="shrink-0">
            <a href="/" className="flex items-center">
              <img
                src={logo}
                alt="Logo"
                className="h-20 sm:h-24 md:h-28 w-auto"
              />
            </a>
          </div>

          {/* Menu Direito - Desktop */}
          <div className="hidden md:block">
            <Menu items={rightMenuItems} position="right" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

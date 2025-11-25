import Menu from "./Menu";
import Button from "./Button";

const Navbar = () => {
  const handleContact = () => {
    // Adicione aqui a lógica de contato (ex: scroll para seção de contato, abrir modal, etc)
    console.log("Botão de contato clicado");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 relative">
          {/* Logo */}
          <div className="shrink-0">
            <a href="#home" className="text-2xl font-bold text-blue-600">
              Logo
            </a>
          </div>

          {/* Menu e Botão de Contato */}
          <div className="flex items-center gap-8">
            <Menu />
            <div className="hidden md:block">
              <Button onClick={handleContact}>Contato</Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

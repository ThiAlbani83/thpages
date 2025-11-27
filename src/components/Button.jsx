const Button = ({ children, onClick, variant = "primary" }) => {
  const variants = {
    primary: "bg-[#2780da] hover:bg-[#1e6bc4] text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white",
  };

  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-lg font-medium transition-colors duration-200 ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;

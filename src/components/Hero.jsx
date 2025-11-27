import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

const Hero = () => {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const techWords = [
    "React",
    "Next.js",
    "TailwindCSS",
    "TypeScript",
    "Node.js",
    "API",
    "UX/UI",
    "SEO",
    "Performance",
    "Responsive",
  ];

  return (
    <section className="relative min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      {/* Animated Background Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#2780da] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-[#f35f36] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-[#38c2f3] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Floating Tech Words */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {techWords.map((word, index) => (
          <div
            key={word}
            className="absolute text-[#38c2f3]/10 font-bold text-xl md:text-2xl animate-float"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              animationDelay: `${index * 0.5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          >
            {word}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white z-10">
            <div className="inline-block mb-4">
              <span className="bg-[#2780da]/20 text-[#38c2f3] px-4 py-2 rounded-full text-sm font-semibold border border-[#2780da]/30">
                🚀 Desenvolvimento Web Profissional
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Transforme sua
              <span className="bg-linear-to-r from-[#2780da] to-[#38c2f3] bg-clip-text text-transparent">
                {" "}
                ideia{" "}
              </span>
              em realidade digital
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Websites e landing pages modernos, rápidos e otimizados que
              convertem visitantes em clientes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button onClick={() => navigate("/contato")}>
                Começar Meu Projeto
              </Button>
              <button
                onClick={() =>
                  document
                    .getElementById("portfolio")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-6 py-2 rounded-lg font-medium border-2 border-white/30 text-white hover:bg-white/10 transition-all duration-200"
              >
                Ver Portfolio
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-[#38c2f3]">50+</div>
                <div className="text-gray-400 text-sm">Projetos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#38c2f3]">100%</div>
                <div className="text-gray-400 text-sm">Satisfação</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#38c2f3]">24/7</div>
                <div className="text-gray-400 text-sm">Suporte</div>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Card Effect */}
          <div className="relative hidden md:block">
            <div
              className="relative transform transition-transform duration-300"
              style={{
                transform: `perspective(1000px) rotateY(${
                  mousePosition.x - 10
                }deg) rotateX(${-(mousePosition.y - 10)}deg)`,
              }}
            >
              {/* Code Window Mockup */}
              <div className="bg-slate-800 rounded-lg shadow-2xl overflow-hidden border border-slate-700">
                {/* Window Header */}
                <div className="bg-slate-700 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-gray-400 text-sm ml-4">index.jsx</div>
                </div>

                {/* Code Content */}
                <div className="p-6 font-mono text-sm">
                  <div className="space-y-2">
                    <div>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-blue-300">SeuWebsite</span>{" "}
                      <span className="text-white">=</span>{" "}
                      <span className="text-yellow-300">{"() => {"}</span>
                    </div>
                    <div className="ml-4">
                      <span className="text-purple-400">return</span>{" "}
                      <span className="text-white">{"("}</span>
                    </div>
                    <div className="ml-8">
                      <span className="text-gray-500">{"<"}</span>
                      <span className="text-green-400">div</span>
                      <span className="text-gray-500">{">"}</span>
                    </div>
                    <div className="ml-12">
                      <span className="text-blue-300">Design Moderno</span>
                      <span className="animate-pulse text-cyan-400"> ✓</span>
                    </div>
                    <div className="ml-12">
                      <span className="text-blue-300">Performance</span>
                      <span className="animate-pulse text-cyan-400 animation-delay-1000">
                        {" "}
                        ✓
                      </span>
                    </div>
                    <div className="ml-12">
                      <span className="text-blue-300">SEO Otimizado</span>
                      <span className="animate-pulse text-cyan-400 animation-delay-2000">
                        {" "}
                        ✓
                      </span>
                    </div>
                    <div className="ml-12">
                      <span className="text-blue-300">Responsivo</span>
                      <span className="animate-pulse text-cyan-400 animation-delay-3000">
                        {" "}
                        ✓
                      </span>
                    </div>
                    <div className="ml-8">
                      <span className="text-gray-500">{"</"}</span>
                      <span className="text-green-400">div</span>
                      <span className="text-gray-500">{">"}</span>
                    </div>
                    <div className="ml-4">
                      <span className="text-white">{")"}</span>
                    </div>
                    <div>
                      <span className="text-yellow-300">{"}"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-linear-to-r from-[#2780da] to-[#38c2f3] text-white px-4 py-2 rounded-lg shadow-lg text-sm font-semibold animate-bounce">
                100% Responsivo
              </div>
              <div className="absolute -bottom-4 -left-4 bg-linear-to-r from-[#f35f36] to-[#f9b121] text-white px-4 py-2 rounded-lg shadow-lg text-sm font-semibold animate-bounce animation-delay-1000">
                Alta Performance
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center text-white/50">
          <span className="text-sm mb-2">Scroll</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;

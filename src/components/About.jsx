import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  const services = [
    {
      icon: "🎨",
      title: "Design Moderno",
      description:
        "Interfaces elegantes e intuitivas que encantam usuários e fortalecem sua marca.",
      color: "from-[#2780da] to-[#38c2f3]",
    },
    {
      icon: "⚡",
      title: "Performance",
      description:
        "Sites ultra-rápidos otimizados para SEO e experiência do usuário impecável.",
      color: "from-[#f35f36] to-[#f9b121]",
    },
    {
      icon: "📱",
      title: "Responsividade",
      description:
        "Experiência perfeita em qualquer dispositivo, de smartphones a desktops.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: "🚀",
      title: "Tecnologias Modernas",
      description:
        "React, Next.js, TailwindCSS e as melhores ferramentas do mercado.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const stats = [
    { value: "5+", label: "Anos de Experiência" },
    { value: "50+", label: "Projetos Entregues" },
    { value: "40+", label: "Clientes Satisfeitos" },
    { value: "99%", label: "Taxa de Sucesso" },
  ];

  const techStack = [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "TailwindCSS",
    "Node.js",
    "Git",
    "Figma",
  ];

  return (
    <section id="about" className="py-20 bg-linear-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#2780da]/10 text-[#2780da] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Sobre Mim
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transformando código em
            <span className="bg-linear-to-r from-[#2780da] to-[#38c2f3] bg-clip-text text-transparent">
              {" "}
              experiências digitais
            </span>
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Left Side - Story */}
          <div className="space-y-6">
            <div className="relative">
              {/* Decorative Element */}
              <div className="absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-[#2780da] to-[#38c2f3] rounded-full"></div>

              <div className="pl-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Olá! 👋 Sou desenvolvedor web front-end
                </h3>

                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Há <span className="font-bold text-[#2780da]">5 anos</span>,
                    mergulhei no universo do desenvolvimento web e desde então
                    tenho transformado ideias em produtos digitais que fazem a
                    diferença.
                  </p>

                  <p>
                    Minha jornada começou com curiosidade sobre como sites
                    funcionam e evoluiu para uma paixão por criar{" "}
                    <span className="font-semibold text-gray-900">
                      experiências web excepcionais
                    </span>{" "}
                    que combinam estética impecável com performance de alto
                    nível.
                  </p>

                  <p>
                    Especializado em{" "}
                    <span className="font-semibold text-gray-900">React</span> e
                    tecnologias modernas, ajudo empresas e empreendedores a
                    estabelecerem sua presença digital com sites que não apenas
                    impressionam visualmente, mas também{" "}
                    <span className="font-semibold text-gray-900">
                      convertem visitantes em clientes
                    </span>
                    .
                  </p>

                  <p>
                    Cada projeto é uma oportunidade de superar expectativas.
                    Trabalho com dedicação para entregar soluções que sejam
                    rápidas, responsivas e alinhadas aos seus objetivos de
                    negócio.
                  </p>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="pl-8 pt-6">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Tecnologias que domino
              </h4>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-[#2780da] hover:text-[#2780da] transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Stats & Visual */}
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-3xl font-bold bg-linear-to-r from-[#2780da] to-[#38c2f3] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Code Snippet Decoration */}
            <div className="bg-slate-900 rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-400 text-xs ml-2">passion.js</span>
              </div>
              <div className="font-mono text-sm space-y-2">
                <div>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-300">developer</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-300">{"{"}</span>
                </div>
                <div className="ml-4">
                  <span className="text-blue-300">name</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-300">'Thiago'</span>
                  <span className="text-white">,</span>
                </div>
                <div className="ml-4">
                  <span className="text-blue-300">role</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-300">'Frontend Developer'</span>
                  <span className="text-white">,</span>
                </div>
                <div className="ml-4">
                  <span className="text-blue-300">experience</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-orange-400">5</span>
                  <span className="text-white">,</span>
                </div>
                <div className="ml-4">
                  <span className="text-blue-300">passion</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-300">
                    'Building amazing web experiences'
                  </span>
                </div>
                <div>
                  <span className="text-yellow-300">{"}"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            O que eu ofereço
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group relative bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Gradient Border Effect */}
                <div
                  className={`absolute inset-0 bg-linear-to-r ${service.color} rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                <div className="relative">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  <svg
                    className="w-6 h-6 text-[#2780da]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-600 mb-6">
            Pronto para transformar sua visão em realidade?
          </p>
          <button
            onClick={() => navigate("/contato")}
            className="px-8 py-4 bg-linear-to-r from-[#2780da] to-[#38c2f3] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Vamos conversar sobre seu projeto
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;

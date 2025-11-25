import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Portfolio = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  const projects = [
    {
      id: 1,
      title: "E-commerce Premium",
      category: "E-commerce",
      description:
        "Plataforma completa de vendas online com painel administrativo e integração de pagamentos.",
      fullDescription:
        "Desenvolvemos uma plataforma de e-commerce completa e escalável, com design moderno e intuitivo. O projeto inclui um painel administrativo robusto para gerenciamento de produtos, pedidos e clientes. Implementamos integração com gateway de pagamentos Stripe, sistema de carrinho de compras otimizado e área de membros com histórico de pedidos. A plataforma é 100% responsiva e otimizada para conversão.",
      tags: ["React", "Next.js", "Stripe"],
      image:
        "https://via.placeholder.com/600x400/1e293b/3b82f6?text=E-commerce+Premium",
      images: [
        "https://via.placeholder.com/800x600/1e293b/3b82f6?text=E-commerce+Home",
        "https://via.placeholder.com/800x600/1e293b/3b82f6?text=E-commerce+Produtos",
        "https://via.placeholder.com/800x600/1e293b/3b82f6?text=E-commerce+Carrinho",
        "https://via.placeholder.com/800x600/1e293b/3b82f6?text=E-commerce+Admin",
      ],
      client: "Loja Premium Fashion",
      duration: "3 meses",
      year: "2024",
    },
    {
      id: 2,
      title: "Dashboard Analytics",
      category: "Dashboard",
      description:
        "Dashboard interativo com gráficos em tempo real e análise de dados avançada.",
      fullDescription:
        "Dashboard completo de analytics com visualização de dados em tempo real. Implementamos diversos tipos de gráficos interativos usando Chart.js, incluindo gráficos de linha, barras, pizza e área. O sistema conta com filtros avançados por período, exportação de relatórios em PDF e integração com APIs de terceiros. A interface é altamente responsiva e otimizada para performance mesmo com grandes volumes de dados.",
      tags: ["React", "TypeScript", "Chart.js"],
      image:
        "https://via.placeholder.com/600x400/1e293b/8b5cf6?text=Dashboard+Analytics",
      images: [
        "https://via.placeholder.com/800x600/1e293b/8b5cf6?text=Dashboard+Overview",
        "https://via.placeholder.com/800x600/1e293b/8b5cf6?text=Dashboard+Graficos",
        "https://via.placeholder.com/800x600/1e293b/8b5cf6?text=Dashboard+Relatorios",
        "https://via.placeholder.com/800x600/1e293b/8b5cf6?text=Dashboard+Config",
      ],
      client: "Tech Analytics Corp",
      duration: "2 meses",
      year: "2024",
    },
    {
      id: 3,
      title: "Landing Page SaaS",
      category: "Landing Page",
      description:
        "Landing page moderna e otimizada para conversão de software como serviço.",
      fullDescription:
        "Landing page de alta conversão desenvolvida para um produto SaaS. Utilizamos animações suaves com Framer Motion para criar uma experiência envolvente e moderna. A página inclui seções estratégicas de hero, features, depoimentos, pricing e FAQ. Implementamos formulários otimizados para captação de leads com integração a plataformas de email marketing. A performance é excepcional com 95+ no Google PageSpeed.",
      tags: ["Next.js", "TailwindCSS", "Framer Motion"],
      image:
        "https://via.placeholder.com/600x400/1e293b/06b6d4?text=Landing+Page+SaaS",
      images: [
        "https://via.placeholder.com/800x600/1e293b/06b6d4?text=Landing+Hero",
        "https://via.placeholder.com/800x600/1e293b/06b6d4?text=Landing+Features",
        "https://via.placeholder.com/800x600/1e293b/06b6d4?text=Landing+Pricing",
        "https://via.placeholder.com/800x600/1e293b/06b6d4?text=Landing+Mobile",
      ],
      client: "CloudSync SaaS",
      duration: "1 mês",
      year: "2025",
    },
    {
      id: 4,
      title: "App Fitness",
      category: "Web App",
      description:
        "Aplicação web para acompanhamento de treinos e evolução física com gamificação.",
      fullDescription:
        "Aplicação web progressiva (PWA) para acompanhamento de treinos e evolução física. O app inclui sistema de gamificação com conquistas e rankings, planejamento de treinos personalizados, registro de exercícios com histórico completo e gráficos de evolução. Desenvolvido com Firebase para autenticação e banco de dados em tempo real. O aplicativo funciona offline e pode ser instalado no dispositivo móvel.",
      tags: ["React", "Firebase", "PWA"],
      image:
        "https://via.placeholder.com/600x400/1e293b/10b981?text=App+Fitness",
      images: [
        "https://via.placeholder.com/800x600/1e293b/10b981?text=Fitness+Dashboard",
        "https://via.placeholder.com/800x600/1e293b/10b981?text=Fitness+Treinos",
        "https://via.placeholder.com/800x600/1e293b/10b981?text=Fitness+Evolucao",
        "https://via.placeholder.com/800x600/1e293b/10b981?text=Fitness+Gamificacao",
      ],
      client: "FitPro Studio",
      duration: "4 meses",
      year: "2024",
    },
    {
      id: 5,
      title: "Portfolio Fotógrafo",
      category: "Portfolio",
      description:
        "Site portfolio elegante com galeria interativa e animações suaves.",
      fullDescription:
        "Portfolio profissional para fotógrafo com foco em experiência visual impactante. Desenvolvemos uma galeria interativa com lightbox customizado, transições suaves e lazy loading otimizado para performance. O site conta com integração ao Sanity CMS para gerenciamento fácil do conteúdo. Implementamos animações sofisticadas com GSAP e otimizamos todas as imagens para web mantendo a qualidade visual.",
      tags: ["Next.js", "GSAP", "Sanity"],
      image:
        "https://via.placeholder.com/600x400/1e293b/f59e0b?text=Portfolio+Fotografo",
      images: [
        "https://via.placeholder.com/800x600/1e293b/f59e0b?text=Portfolio+Home",
        "https://via.placeholder.com/800x600/1e293b/f59e0b?text=Portfolio+Galeria",
        "https://via.placeholder.com/800x600/1e293b/f59e0b?text=Portfolio+Projetos",
        "https://via.placeholder.com/800x600/1e293b/f59e0b?text=Portfolio+Sobre",
      ],
      client: "João Santos Fotografia",
      duration: "1.5 mês",
      year: "2024",
    },
    {
      id: 6,
      title: "Sistema Gestão",
      category: "Web App",
      description:
        "Sistema completo de gestão empresarial com controle de estoque e vendas.",
      fullDescription:
        "Sistema ERP completo desenvolvido para gestão empresarial. Inclui módulos de controle de estoque com alertas de baixa, gestão de vendas com emissão de notas, controle financeiro com fluxo de caixa, cadastro de clientes e fornecedores, e relatórios gerenciais detalhados. Backend robusto em Node.js com PostgreSQL e autenticação segura com diferentes níveis de acesso. Interface intuitiva e responsiva.",
      tags: ["React", "Node.js", "PostgreSQL"],
      image:
        "https://via.placeholder.com/600x400/1e293b/ef4444?text=Sistema+Gestao",
      images: [
        "https://via.placeholder.com/800x600/1e293b/ef4444?text=Gestao+Dashboard",
        "https://via.placeholder.com/800x600/1e293b/ef4444?text=Gestao+Estoque",
        "https://via.placeholder.com/800x600/1e293b/ef4444?text=Gestao+Vendas",
        "https://via.placeholder.com/800x600/1e293b/ef4444?text=Gestao+Relatorios",
      ],
      client: "Empresa ABC Ltda",
      duration: "5 meses",
      year: "2023",
    },
  ];

  const categories = [
    "all",
    "E-commerce",
    "Landing Page",
    "Dashboard",
    "Web App",
    "Portfolio",
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setIsImageExpanded(false);
    document.body.style.overflow = "hidden"; // Prevent background scroll
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    setIsImageExpanded(false);
    document.body.style.overflow = "unset";
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const toggleImageExpansion = () => {
    setIsImageExpanded(!isImageExpanded);
  };

  return (
    <section
      id="portfolio"
      className="py-20 bg-linear-to-r from-slate-900 to-slate-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-purple-500/30">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Projetos que
            <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {" "}
              geram resultados
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cada projeto é uma história de sucesso. Confira alguns trabalhos que
            transformaram a presença digital dos meus clientes.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category
                  ? "bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                  : "bg-slate-700 text-gray-300 border border-slate-600 hover:border-purple-500 hover:text-purple-400"
              }`}
            >
              {category === "all" ? "Todos" : category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={() => openProjectModal(project)}
                      className="px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-purple-600 hover:text-white"
                    >
                      Ver Projeto
                    </button>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Accent Line */}
              <div className="h-1 bg-linear-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-300">
              Nenhum projeto encontrado nesta categoria.
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center bg-linear-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Gostou do que viu?</h3>
          <p className="text-xl mb-8 opacity-90">
            Seu projeto pode ser o próximo desta lista. Vamos conversar!
          </p>
          <button
            onClick={() => navigate("/contato")}
            className="px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Iniciar Meu Projeto
          </button>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold bg-linear-to-r from-white to-blue-600 bg-clip-text text-transparent mb-2">
              50+
            </div>
            <div className="text-gray-400 text-sm">Projetos Completos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-linear-to-r from-white to-blue-600 bg-clip-text text-transparent mb-2">
              40+
            </div>
            <div className="text-gray-400 text-sm">Clientes Felizes</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-linear-to-r from-white to-blue-600 bg-clip-text text-transparent mb-2">
              5
            </div>
            <div className="text-gray-400 text-sm">Anos de Experiência</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-linear-to-r from-white to-blue-600 bg-clip-text text-transparent mb-2">
              99%
            </div>
            <div className="text-gray-400 text-sm">Satisfação</div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeProjectModal}
        >
          <div
            className="bg-slate-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeProjectModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-slate-800 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors duration-200"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="p-8">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-semibold border border-purple-500/30">
                    {selectedProject.category}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {selectedProject.year}
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-white mb-2">
                  {selectedProject.title}
                </h2>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Cliente: {selectedProject.client}
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Duração: {selectedProject.duration}
                  </div>
                </div>
              </div>

              {/* Image Carousel */}
              <div className="mb-6">
                <div className="relative bg-slate-800 rounded-xl overflow-hidden">
                  {/* Main Image */}
                  <div className="relative aspect-video">
                    <img
                      src={selectedProject.images[currentImageIndex]}
                      alt={`${selectedProject.title} - Imagem ${
                        currentImageIndex + 1
                      }`}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={toggleImageExpansion}
                    />

                    {/* Navigation Arrows */}
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-200"
                        >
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
                              d="M15 19l-7-7 7-7"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-200"
                        >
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
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      </>
                    )}

                    {/* Click to Expand Indicator */}
                    <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg text-white text-sm flex items-center gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                        />
                      </svg>
                      Clique para expandir
                    </div>

                    {/* Image Counter */}
                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg text-white text-sm">
                      {currentImageIndex + 1} / {selectedProject.images.length}
                    </div>
                  </div>

                  {/* Thumbnail Navigation */}
                  {selectedProject.images.length > 1 && (
                    <div className="flex gap-2 p-4 overflow-x-auto">
                      {selectedProject.images.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                            currentImageIndex === index
                              ? "border-purple-500 scale-105"
                              : "border-slate-700 hover:border-slate-500"
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Sobre o Projeto
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Tecnologias Utilizadas
                </h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-slate-800 text-purple-400 rounded-lg text-sm font-medium border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-6 border-t border-slate-800">
                <button
                  onClick={() => {
                    closeProjectModal();
                    navigate("/contato");
                  }}
                  className="w-full py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Quero um projeto assim!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expanded Image Modal */}
      {isImageExpanded && selectedProject && (
        <div
          className="fixed inset-0 bg-black/95 z-60 flex items-center justify-center p-4"
          onClick={toggleImageExpansion}
        >
          <button
            onClick={toggleImageExpansion}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors duration-200"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <img
            src={selectedProject.images[currentImageIndex]}
            alt={`${selectedProject.title} - Expandido`}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Navigation in Expanded View */}
          {selectedProject.images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-200"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-200"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Counter in Expanded View */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-lg">
                {currentImageIndex + 1} / {selectedProject.images.length}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default Portfolio;

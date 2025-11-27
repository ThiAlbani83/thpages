import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    deadline: "",
    description: "",
    features: [],
    hasDesign: "",
    referenceUrl: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const projectTypes = [
    "Landing Page",
    "Site Institucional",
    "E-commerce",
    "Blog",
    "Dashboard/Painel",
    "Aplicação Web",
    "Portfolio",
    "Outro",
  ];

  const budgetRanges = [
    "R$ 1.000 - R$ 3.000",
    "R$ 3.000 - R$ 5.000",
    "R$ 5.000 - R$ 10.000",
    "R$ 10.000 - R$ 20.000",
    "R$ 20.000+",
    "A definir",
  ];

  const featureOptions = [
    "Design Responsivo",
    "SEO Otimizado",
    "Integração com Redes Sociais",
    "Sistema de Blog",
    "Área de Membros/Login",
    "Pagamento Online",
    "Formulário de Contato",
    "Chat Online",
    "Newsletter",
    "Multi-idioma",
    "Analytics",
    "Painel Administrativo",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFeatureToggle = (feature) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envio (aqui você integraria com seu backend)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Dados do formulário:", formData);

    setIsSubmitting(false);
    setSubmitSuccess(true);

    // Resetar após 3 segundos
    setTimeout(() => {
      setSubmitSuccess(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        deadline: "",
        description: "",
        features: [],
        hasDesign: "",
        referenceUrl: "",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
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
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Voltar ao site
            </button>
            <a
              href="/"
              className="text-2xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Logo
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="bg-[#2780da]/20 text-[#38c2f3] px-4 py-2 rounded-full text-sm font-semibold border border-[#2780da]/30">
              🚀 Comece Seu Projeto
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Vamos construir algo
            <span className="bg-linear-to-r from-[#2780da] to-[#38c2f3] bg-clip-text text-transparent">
              {" "}
              incrível juntos
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Preencha o formulário abaixo com os detalhes do seu projeto e
            entrarei em contato em até 24 horas.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8"
        >
          {/* Personal Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-[#2780da] text-white rounded-full flex items-center justify-center text-sm">
                1
              </span>
              Informações Pessoais
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                  placeholder="João Silva"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                  placeholder="joao@exemplo.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Telefone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                  placeholder="(11) 99999-9999"
                />
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Empresa (opcional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                  placeholder="Minha Empresa Ltda"
                />
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-[#2780da] text-white rounded-full flex items-center justify-center text-sm">
                2
              </span>
              Detalhes do Projeto
            </h2>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="projectType"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Tipo de Projeto *
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                >
                  <option value="">Selecione uma opção</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Orçamento Estimado *
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Selecione uma faixa</option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="deadline"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Prazo Desejado *
                  </label>
                  <input
                    type="text"
                    id="deadline"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                    placeholder="Ex: 30 dias, 2 meses"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Descrição do Projeto *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200 resize-none"
                  placeholder="Conte-nos sobre seu projeto, objetivos, público-alvo e qualquer outra informação relevante..."
                />
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-[#2780da] text-white rounded-full flex items-center justify-center text-sm">
                3
              </span>
              Funcionalidades Desejadas
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Selecione todas as funcionalidades que você precisa:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featureOptions.map((feature) => (
                <label
                  key={feature}
                  className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                    formData.features.includes(feature)
                      ? "border-[#2780da] bg-[#2780da]/5"
                      : "border-gray-300 hover:border-[#2780da]/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.features.includes(feature)}
                    onChange={() => handleFeatureToggle(feature)}
                    className="w-5 h-5 text-[#2780da] rounded focus:ring-2 focus:ring-[#2780da]"
                  />
                  <span className="text-sm text-gray-700">{feature}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-[#2780da] text-white rounded-full flex items-center justify-center text-sm">
                4
              </span>
              Informações Adicionais
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Você já tem um design pronto? *
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasDesign"
                      value="yes"
                      checked={formData.hasDesign === "yes"}
                      onChange={handleChange}
                      required
                      className="w-4 h-4 text-[#2780da] focus:ring-2 focus:ring-[#2780da]"
                    />
                    <span className="text-gray-700">Sim</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasDesign"
                      value="no"
                      checked={formData.hasDesign === "no"}
                      onChange={handleChange}
                      required
                      className="w-4 h-4 text-[#2780da] focus:ring-2 focus:ring-[#2780da]"
                    />
                    <span className="text-gray-700">
                      Não, preciso de design
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <label
                  htmlFor="referenceUrl"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Sites de Referência (opcional)
                </label>
                <input
                  type="url"
                  id="referenceUrl"
                  name="referenceUrl"
                  value={formData.referenceUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2780da] focus:border-transparent transition-all duration-200"
                  placeholder="https://exemplo.com"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Compartilhe URLs de sites que você admira ou que sirvam de
                  inspiração
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="border-t border-gray-200 pt-8">
            <button
              type="submit"
              disabled={isSubmitting || submitSuccess}
              className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                submitSuccess
                  ? "bg-green-600 text-white"
                  : isSubmitting
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-linear-to-r from-[#2780da] to-[#38c2f3] text-white hover:shadow-xl"
              }`}
            >
              {submitSuccess ? (
                <span className="flex items-center justify-center gap-2">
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Enviado com Sucesso!
                </span>
              ) : isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Enviando...
                </span>
              ) : (
                "Enviar Proposta de Projeto"
              )}
            </button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Ao enviar este formulário, você concorda em ser contatado sobre
              seu projeto.
            </p>
          </div>
        </form>

        {/* Trust Indicators */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="text-white">
            <div className="text-3xl mb-2">⚡</div>
            <div className="font-semibold mb-1">Resposta Rápida</div>
            <div className="text-sm text-gray-400">Em até 24 horas</div>
          </div>
          <div className="text-white">
            <div className="text-3xl mb-2">🔒</div>
            <div className="font-semibold mb-1">100% Seguro</div>
            <div className="text-sm text-gray-400">Seus dados protegidos</div>
          </div>
          <div className="text-white">
            <div className="text-3xl mb-2">💼</div>
            <div className="font-semibold mb-1">Sem Compromisso</div>
            <div className="text-sm text-gray-400">Orçamento gratuito</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

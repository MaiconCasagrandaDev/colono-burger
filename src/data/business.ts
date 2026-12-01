const enderecoBusca = "Bairro Planalto, Bento Gonçalves - RS";

export const business = {
  nome: "Colono Burger",
  slogan: "Sabor rústico da Serra Gaúcha",
  cidade: "Bento Gonçalves - RS",
  endereco: "Bairro Planalto, Bento Gonçalves - RS",
  enderecoAviso: "Endereço fictício",
  whatsapp: "5554996229897",
  horarios: [
    { dias: "Terça a domingo", horas: "18:30 às 23:30", aberto: true },
    { dias: "Segunda-feira", horas: "Fechado", aberto: false },
  ],
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoBusca)}`,
  wazeUrl: `https://waze.com/ul?q=${encodeURIComponent(enderecoBusca)}`,
};

export const navLinks = [
  { rotulo: "Cardápio", href: "#cardapio" },
  { rotulo: "Como pedir", href: "#como-pedir" },
  { rotulo: "Visitar", href: "#localizacao" },
];

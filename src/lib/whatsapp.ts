import { business } from "../data/business";

const mensagemPadrao =
  "Olá, Maicon! Vi a demo do Colono Burger e quero um site assim para o meu negócio.";

export function whatsappLink(mensagem: string = mensagemPadrao) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
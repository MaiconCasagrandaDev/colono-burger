import { Beef, CupSoda, Flame, Leaf, Utensils, type LucideIcon } from "lucide-react";
import batatas from "../assets/menu/batatas-rusticas.webp";
import veggie from "../assets/menu/bella-serra-veggie.webp";
import prime from "../assets/menu/colono-prime-burger.webp";
import costela from "../assets/menu/costela-chimichurri.webp";
import milkshake from "../assets/menu/milkshake.webp";
import smash from "../assets/menu/smash-duplo-bacon.webp";

export type ItemCardapio = {
  nome: string;
  preco: string;
  descricao: string;
  etiqueta: string;
  destaque: boolean;
  info: string;
  Icone: LucideIcon;
  imagem: string;
};

export const menu: ItemCardapio[] = [
  {
    nome: "Colono Prime Burger",
    preco: "R$ 42,90",
    descricao:
      "Double smashed Angus 180g, queijo colonial tostado, bacon artesanal da serra, cebola caramelizada no vinho tinto e maionese defumada no pão brioche.",
    etiqueta: "Carro-chefe",
    destaque: true,
    info: "Double 180g",
    Icone: Beef,
    imagem: prime,
  },
  {
    nome: "Costela & Chimichurri",
    preco: "R$ 44,90",
    descricao:
      "Hambúrguer de costela bovina 200g, queijo provolone derretido, chimichurri fresco da casa e rúcula silvestre no pão rústico.",
    etiqueta: "Na brasa",
    destaque: false,
    info: "Costela 200g",
    Icone: Flame,
    imagem: costela,
  },
  {
    nome: "Smash Duplo Bacon",
    preco: "R$ 38,90",
    descricao:
      "Dois ultra smashes crocantes de 90g, cheddar inglês cremoso, fatias crocantes de bacon colonial e molho secreto Colono.",
    etiqueta: "Mais vendido",
    destaque: false,
    info: "Ultra smash 2x90g",
    Icone: Flame,
    imagem: smash,
  },
  {
    nome: "Bella Serra Veggie",
    preco: "R$ 39,90",
    descricao:
      "Burger de grão-de-bico com cogumelos salteados, queijo provolone empanado, tomate grelhado e pesto artesanal de manjericão.",
    etiqueta: "Vegetariano",
    destaque: false,
    info: "100% vegetariano",
    Icone: Leaf,
    imagem: veggie,
  },
  {
    nome: "Batatas Rústicas & Alecrim",
    preco: "R$ 24,90",
    descricao:
      "Batatas rústicas cortadas à mão com casca, aromatizadas com alecrim fresco da serra gaúcha, sal grosso e aioli de alho assado.",
    etiqueta: "Para compartilhar",
    destaque: false,
    info: "400g na brasa",
    Icone: Utensils,
    imagem: batatas,
  },
  {
    nome: "Milk-shake Doce de Leite & Vinho",
    preco: "R$ 26,90",
    descricao:
      "Sorvete artesanal de baunilha batido com doce de leite caseiro cremoso e redução aveludada de vinho colonial gaúcho.",
    etiqueta: "Sobremesa especial",
    destaque: true,
    info: "450ml cremoso",
    Icone: CupSoda,
    imagem: milkshake,
  },
];
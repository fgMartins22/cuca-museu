import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Introducao } from "./pages/Introducao";
import { OrigemProjeto } from "./pages/OrigemProjeto";
import { SobreMuseu } from "./pages/SobreMuseu";
import { Identidade } from "./pages/Identidade";
import { Conceito } from "./pages/Conceito";
import { Tipologias } from "./pages/Tipologias";
import { Expressoes } from "./pages/Expressoes";
import { Preservar } from "./pages/Preservar";
import { ExposicaoVirtual } from "./pages/ExposicaoVirtual";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/introducao",
    Component: Introducao,
  },
  {
    path: "/origem",
    Component: OrigemProjeto,
  },
  {
    path: "/sobre",
    Component: SobreMuseu,
  },
  {
    path: "/identidade",
    Component: Identidade,
  },
  {
    path: "/conceito",
    Component: Conceito,
  },
  {
    path: "/tipologias",
    Component: Tipologias,
  },
  {
    path: "/expressoes",
    Component: Expressoes,
  },
  {
    path: "/preservar",
    Component: Preservar,
  },
  {
    path: "/exposicao",
    Component: ExposicaoVirtual,
  },
]);

import { asset } from "@/lib/asset";

export const clients = [
  "Amadeus",
  "Vodafone",
  "Thales",
  "Inditex",
  "Banco Santander",
  "American Express",
  "Bank of America",
  "IKEA",
  "Quirón Salud",
  "Meliá",
] as const;

export const stats = [
  {
    prefix: "+",
    value: 1000,
    label:
      "Mentores entrenados: «más de un millar», según la página de training.",
  },
  {
    prefix: "+",
    value: 12,
    label: "Años trabajando con CTT® en diagnóstico de cultura corporativa.",
  },
  {
    prefix: "+",
    value: 40,
    label: "Organizaciones y cerca de 1.000 líderes, en el trabajo con CTT®.",
  },
] as const;

export type Program = {
  title: string;
  body: string;
  tags: string[];
  wide?: boolean;
};

export const programs: Program[] = [
  {
    title: "Coaching sistémico de equipos",
    body: "La mirada sistémica permite, de forma simple y concreta, obtener alternativas no incluidas en el mapa de posibles soluciones. Se trata de representar fuera, en un espacio físico, las relaciones y dinámicas de un equipo.",
    tags: ["Estudio · hasta 20 personas", "Triángulo SySt®"],
    wide: true,
  },
  {
    title: "Training y mentoring",
    body: "Creemos más en el itinerario que en un taller aislado. El entrenamiento de mentores es en sí un proceso de formación en comunicación, liderazgo y gestión de equipos. Nuestros profesionales han entrenado más de un millar de mentores.",
    tags: ["Programa de 6 meses", "Grandes empresas, España e internacional"],
  },
  {
    title: "Talento en femenino",
    body: "Cinco sesiones grupales y tres individuales (counselling). Lo han diseñado Sara Ferreras, Pilar García de Viedma y Remedios Torrijos a partir de su trabajo con mujeres directivas.",
    tags: ["5 sesiones grupales", "3 sesiones individuales"],
  },
  {
    title: "Liderazgo con PDA",
    body: "El PDA describe el perfil conductual de las personas: talentos, habilidades, motivaciones y áreas a desarrollar. Fácil de completar (10–20 minutos).",
    tags: ["10–20 minutos", "PDA Assessment"],
  },
  {
    title: "Diagnóstico de cultura corporativa",
    body: "Más de 12 años trabajando con CTT® en más de 40 organizaciones y con cerca de 1.000 líderes, para medir y articular cultura y estrategia.",
    tags: ["CTT®", "+12 años · +40 organizaciones"],
  },
  {
    title: "Constelaciones organizacionales",
    body: "Poner a la vista dinámicas invisibles que inhiben el logro de los objetivos.",
    tags: ["A medida"],
  },
  {
    title: "Eneagrama para empresas",
    body: "Nueve tipologías de jefes y de colaboradores, a partir de la formación del equipo en la metodología de Claudio Naranjo (SAT®).",
    tags: ["9 tipologías", "SAT®"],
  },
  {
    title: "Comunicación con PNL",
    body: "PNL aplicada a la comunicación corporativa, combinada con teatro y comunicación no violenta, en formato in company.",
    tags: ["In company"],
  },
];

export type CaseFile = {
  id: string;
  title: string;
  meta: string;
  lead?: boolean;
};

export const cases: CaseFile[] = [
  {
    id: "CF-01",
    title: "Más que Mentoring. Grupo Thales",
    meta: "Citado en la página del Triángulo SySt®. No se publica un resultado cuantificado, y aquí tampoco se añade.",
    lead: true,
  },
  {
    id: "CF-04",
    title: "Mentoring y entrenamiento de directores",
    meta: "Compañía líder en telecomunicaciones.",
  },
  {
    id: "CF-05",
    title: "Coaching de equipos y transformación cultural",
    meta: "Empresa de autoportes para coches de alta gama, en 3 países.",
  },
  {
    id: "CF-09",
    title: "Entrenamiento en atención al cliente",
    meta: "Médicos y enfermeras de dos grandes hospitales.",
  },
];

export const methodSteps = [
  {
    title: "Triángulo SySt®",
    body: "Método propio, publicado como página en talentum.es. En esa misma página aparece el proyecto «Más que Mentoring. Grupo Thales». Los vértices no se describen en la web actual.",
  },
  {
    title: "PDA Assessment",
    body: "Perfil conductual, de 10 a 20 minutos, para reportes individuales y de equipo.",
  },
  {
    title: "CTT®",
    body: "Cultural Transformation Tools. Más de 12 años, más de 40 organizaciones y cerca de 1.000 líderes, según publica Talentum.",
  },
  {
    title: "Constelaciones organizacionales",
    body: "Representar fuera, en un espacio físico, las dinámicas que bloquean a un equipo o a una organización.",
  },
] as const;

export const team = [
  {
    name: "Juan Londoño",
    bio: "Licenciado en Empresariales. Máster por la Universidad de Pennsylvania y por la Universidad Libre de Bruselas. Formado en CTT® y en constelaciones organizacionales.",
    photo: asset("img/juan-l.png"),
  },
  {
    name: "Sara Ferreras",
    bio: "PCC (International Coach Federation). Más de 2.500 horas de coaching en más de 50 organizaciones.",
    photo: asset("img/Sara1.png"),
  },
  {
    name: "Pilar García de Viedma",
    bio: "MCC. Coach en IESE Business School. Más de 3.500 horas de coaching.",
    photo: asset("img/Pilar-Garcia-de-Viedma.png"),
  },
  {
    name: "Teresa Nafria",
    bio: "Pedagogía Social y Laboral. Coach sistémica (Instituto Bert Hellinger). Directora del Máster en Coaching y Gestión del Talento en EUDE.",
    photo: asset("img/teresaok.jpg"),
  },
  {
    name: "Remedios Torrijos",
    bio: "Doctora. Profesora de Human Resources & Organizational Behavior en el IE Business School desde 2001.",
    photo: asset("img/remedios.png"),
  },
];

export const images = {
  hero: asset("img/hero-estudio.jpg"),
  conversacion: asset("img/estudio-conversacion.jpg"),
  muro: asset("img/estudio-muro.jpg"),
  leaf: asset("img/leaf-t.png"),
  viaducto: asset("img/viaducto.jpg"),
  playmobil: asset("img/playmobil-equipo.jpg"),
  jugamos: asset("img/jugamos-seriamente.jpg"),
  estudioSala: asset("img/estudio-sala.jpg"),
  pizarra: asset("img/estudio-pizarra.jpg"),
};

export const contact = {
  email: "juan.londono@talentum.es",
  phone: "+34 620 294 447",
  address: "Estudio Talentum",
  place: "Las Vistillas, Madrid",
  street: "C/ Beatriz Galindo, 4",
};

export const nav = [
  { to: "/", label: "Inicio" },
  { to: "/programas", label: "Programas" },
  { to: "/casos", label: "Casos" },
  { to: "/metodo", label: "Método" },
  { to: "/equipo", label: "Equipo" },
] as const;

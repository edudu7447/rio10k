// Una fila por equipo: nombre, integrantes y ruta opcional al afiche.
const parejasConfirmadas = [
  ["Center Car", "Kevin Sanchez", "Mauro Altamirano", "parejas/center-car.webp"],
  ["Creative Poker", "Jimmy Quinatoa", "Rafa García", "parejas/creative-poker.webp"],
  ["El Cartel del Naipe", "Antonio Chavez", "Maciel", "parejas/el-cartel-del-naipe.webp"],
  ["Los Duros del Bluff", "Robert Guevara", "Nelson Aguirre", "parejas/los-duros-del-bluff.webp"],
  ["Pastaza", "Diego Fer", "Paul Vasquez", "parejas/pastaza.webp"],
  ["Club La Rocka", "Ruso", "La Cajera", "parejas/club-la-rocka.webp"],
  ["Royal Flush", "Francisco Santillan", "Jorge Vergara", "parejas/royal-flush.webp"],
  ["Asesinos", "Fierro", "Granizo", "parejas/asesinos.webp"],
  ["Francotiradores", "Felipão Navarrete", "Byron Escudero", "parejas/francotiradores.jpg"],
  ["Paso y Pipaso", "Waris", "Trotry", "parejas/paso-y-pipaso.webp"],
  ["Rompe Ass", "Renato", "Tutty", "parejas/rompe-as.webp?v=2"],
  ["SharkTV", "Diego Pico", "Mateo Carpio", "parejas/sharktv.webp?v=2"],
  ["Guano City", "Dr Ronal", "Chichita de Guano", "parejas/guano-city.webp"]
];

const listaParejas = $("#lista-parejas");
for (const [equipo, primero, segundo, afiche] of parejasConfirmadas) {
  const tarjeta = nodo("li");
  if (afiche) {
    const boton = nodo("button", "afiche");
    boton.type = "button";
    boton.setAttribute("aria-haspopup", "dialog");
    boton.setAttribute("aria-label", "Ver afiche de " + equipo);
    const imagen = nodo("img");
    imagen.src = afiche;
    imagen.alt = primero + " y " + segundo;
    imagen.loading = "lazy";
    boton.append(imagen);
    boton.addEventListener("click", () => abrir("imagen", afiche, equipo, boton));
    tarjeta.append(boton);
  }
  tarjeta.append(nodo("h4", "", equipo), nodo("p", "", primero + " · " + segundo));
  listaParejas.append(tarjeta);
}

for (const trofeo of trofeos) {
  const boton = trofeo.querySelector("button");
  const imagen = boton.querySelector("img");
  boton.addEventListener("click", () => abrir("imagen", imagen.src, imagen.alt, boton));
}

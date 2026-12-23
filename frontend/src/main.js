// frontend/src/main.js
console.log("🎵 Canciones para Ti - cargando...");

import { iniciarCorazones } from "./corazones.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const loadingDiv = document.getElementById("loading");
const diasContainer = document.getElementById("dias-container");
const errorDiv = document.getElementById("error");

// Aplicar tema según hora
function aplicarTema() {
  const hora = new Date().getHours();
  const esDeDia = hora >= 6 && hora < 18;
  if (esDeDia) {
    document.body.classList.add("tema-claro");
  }
}
aplicarTema();

// Iniciar corazones
setTimeout(() => {
  iniciarCorazones();
}, 2000);

// Event delegation para clics en el calendario
diasContainer.addEventListener("click", async (e) => {
  const florCard = e.target.closest(".flor-card");
  if (!florCard) return;

  const numero = parseInt(florCard.dataset.numero);
  const esDesbloqueada = florCard.classList.contains("desbloqueada");

  if (esDesbloqueada) {
    await cargarDia(numero);
  } else {
    mostrarBloqueo(numero);
  }
});

// Event delegation para botones
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-volver")) {
    volverAlCalendario();
  }
  if (e.target.classList.contains("btn-verificar")) {
    const numero = parseInt(e.target.dataset.numero);
    verificarClave(numero);
  }
  if (e.target.classList.contains("btn-si")) {
    responderSi();
  }
  if (e.target.classList.contains("btn-revelar")) {
    revelarPregunta();
  }
});

// Event delegation para input de clave (Enter)
diasContainer.addEventListener("keypress", (e) => {
  if (e.target.id === "inputClave" && e.key === "Enter") {
    const numero = parseInt(e.target.dataset.numero);
    verificarClave(numero);
  }
});

async function cargarCalendario() {
  try {
    const response = await fetch(`${API_URL}/dias/todos`);
    if (!response.ok) throw new Error("Error en la respuesta");
    const data = await response.json();
    if (data.exito && data.dias.length > 0) {
      mostrarCalendario(data.dias);
    } else {
      mostrarMensajeVacio();
    }
  } catch (error) {
    console.error("Error:", error);
    mostrarError();
  }
}

function mostrarCalendario(dias) {
  loadingDiv.style.display = "none";
  diasContainer.style.display = "grid";
  diasContainer.className = "calendario-grid";

  diasContainer.innerHTML = dias
    .map((dia, index) => {
      const fecha = new Date(dia.fechaDesbloqueo);
      const diaMes = fecha.getDate();
      const mes = fecha.toLocaleDateString("es-ES", { month: "short" });
      const esDiaD = dia.esDiaD;

      if (dia.desbloqueado) {
        return `
        <div class="flor-card desbloqueada" data-numero="${dia.numero}" style="animation-delay: ${index * 0.1}s">
          <div class="flor-icono">${esDiaD ? "🌟" : "🌸"}</div>
          <div class="flor-numero">${dia.numero}</div>
          <div class="flor-fecha">${diaMes} ${mes}</div>
          ${esDiaD ? '<div class="flor-especial">ULTIMO DIA</div>' : ""}
        </div>
      `;
      } else {
        return `
        <div class="flor-card bloqueada" data-numero="${dia.numero}" style="animation-delay: ${index * 0.1}s">
          <div class="flor-icono">🔒</div>
          <div class="flor-numero">${dia.numero}</div>
          <div class="flor-fecha">${diaMes} ${mes}</div>
        </div>
      `;
      }
    })
    .join("");
}

async function cargarDia(numero) {
  try {
    const response = await fetch(`${API_URL}/dias/${numero}`);
    const data = await response.json();

    if (data.exito && data.dia.desbloqueado) {
      mostrarDiaDetalle(data.dia);
    } else {
      mostrarBloqueo(numero);
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

function mostrarDiaDetalle(dia) {
  diasContainer.className = "dia-detalle";

  // 🔴 AQUÍ ESTABA EL BUG: faltaba verificar !dia.claveVerificada
  if (dia.esDiaD && dia.requiereClave && !dia.claveVerificada) {
    diasContainer.innerHTML = `
      <button class="btn-volver">← Volver al calendario</button>
      <div class="dia-card dia-d">
        <div class="dia-numero">El Ultimo dia</div>
        <h2 class="dia-titulo">${dia.tituloCancion}</h2>
        <p class="dia-artista">${dia.artista}</p>
        <div class="clave-container">
          <h3 class="clave-titulo">Este dia esta protegido</h3>
          <p class="clave-texto">Para acceder a este dia necesitas la clave</p>
          <p class="clave-pista">Pista: Esta relacionada con lo que siento por ti </p>
          <input
            type="text"
            id="inputClave"
            class="input-clave"
            placeholder="Ingresa la clave..."
            data-numero="${dia.numero}"
          />
          <button class="btn-verificar" data-numero="${dia.numero}">Verificar</button>
          <div id="mensajeClave" class="mensaje-clave"></div>
        </div>
      </div>
    `;
    return;
  }

  // Si ya verificó la clave o no la requiere, mostrar el contenido normal
  if (dia.esDiaD) {
    diasContainer.innerHTML = `
      <button class="btn-volver">← Volver al calendario</button>
      <div class="dia-card dia-d">
        <div class="dia-numero"> El día más importante </div>
        <h2 class="dia-titulo">${dia.tituloCancion}</h2>
        <p class="dia-artista">${dia.artista}</p>
        <div class="player-container">
          <iframe
            style="border-radius:12px"
            src="https://open.spotify.com/embed/track/${dia.spotifyId}?utm_source=generator&theme=0"
            width="100%"
            height="152"
            frameBorder="0"
            allowfullscreen=""
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy">
          </iframe>
        </div>
        <div class="carta-container">
          <h3 class="carta-titulo"> Una carta para ti</h3>
          <div class="carta-texto">${dia.mensajeDiaD.replace(/\n/g, "<br>")}</div>
        </div>
        <div class="revelar-container">
          <button class="btn-revelar" id="btnRevelar">Tengo algo que preguntarte </button>
        </div>
        <div class="pregunta-container oculta" id="preguntaContainer">
          <h2 class="pregunta">¿Quieres ser mi novia?</h2>
          <div class="botones-pregunta">
            <button class="btn-si">Sí </button>
            <button class="btn-no" id="btnNo">Déjame pensarlo...</button>
          </div>
        </div>
      </div>
    `;
  } else {
    diasContainer.innerHTML = `
      <button class="btn-volver">← Volver al calendario</button>
      <div class="dia-card">
        <div class="dia-numero">Día ${dia.numero}</div>
        <h2 class="dia-titulo">${dia.tituloCancion}</h2>
        <p class="dia-artista">${dia.artista}</p>
        <div class="player-container">
          <iframe
            style="border-radius:12px"
            src="https://open.spotify.com/embed/track/${dia.spotifyId}?utm_source=generator&theme=0"
            width="100%"
            height="152"
            frameBorder="0"
            allowfullscreen=""
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy">
          </iframe>
        </div>
        <p class="dia-dedicatoria">"${dia.dedicatoria}"</p>
      </div>
    `;
  }
}

function mostrarBloqueo(numero) {
  fetch(`${API_URL}/dias/todos`)
    .then((r) => r.json())
    .then((data) => {
      const dia = data.dias.find((d) => d.numero === numero);
      if (!dia) return;

      const fechaDesbloqueo = new Date(dia.fechaDesbloqueo);
      const ahora = new Date();
      const tiempoRestante = fechaDesbloqueo - ahora;

      const horas = Math.floor(tiempoRestante / (1000 * 60 * 60));
      const minutos = Math.floor(
        (tiempoRestante % (1000 * 60 * 60)) / (1000 * 60),
      );
      const dias = Math.floor(horas / 24);
      const horasRestantes = horas % 24;

      diasContainer.className = "dia-detalle";
      diasContainer.innerHTML = `
        <button class="btn-volver">← Volver al calendario</button>
        <div class="dia-card bloqueado-grande">
          <div class="candado-grande">🔒</div>
          <h2 class="titulo-bloqueo">Este día aún no está disponible</h2>
          <p class="texto-bloqueo">La florecita número ${numero} se desbloqueará el</p>
          <p class="fecha-bloqueo">${fechaDesbloqueo.toLocaleDateString(
            "es-ES",
            {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            },
          )}</p>
          <div class="contador-bloqueo">
            <p>Faltan:</p>
            <div class="tiempo-restante">
              ${dias > 0 ? `<span>${dias} días</span>` : ""}
              <span>${horasRestantes}h</span>
              <span>${minutos}m</span>
            </div>
          </div>
          <p class="mensaje-paciencia">Ten paciencia, lo bueno se hace esperar 💕</p>
        </div>
      `;
    });
}

function volverAlCalendario() {
  cargarCalendario();
}

async function verificarClave(numero) {
  const inputClave = document.getElementById("inputClave");
  const mensajeDiv = document.getElementById("mensajeClave");
  const clave = inputClave.value;

  if (!clave) {
    mensajeDiv.textContent = "Por favor ingresa una clave";
    mensajeDiv.className = "mensaje-clave error";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/dias/${numero}/verificar-clave`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clave }),
    });

    const data = await response.json();

    if (data.exito) {
      mensajeDiv.textContent = "✅ Clave correcta, abriendo...";
      mensajeDiv.className = "mensaje-clave exito";

      // ✅ Ahora sí marca claveVerificada y muestra la carta
      setTimeout(() => {
        data.dia.claveVerificada = true;
        mostrarDiaDetalle(data.dia);
      }, 800);
    } else {
      mensajeDiv.textContent = "❌ Clave incorrecta. Intenta de nuevo.";
      mensajeDiv.className = "mensaje-clave error";
      inputClave.value = "";
    }
  } catch (error) {
    console.error("Error:", error);
    mensajeDiv.textContent = "Error al verificar la clave";
    mensajeDiv.className = "mensaje-clave error";
  }
}

function responderSi() {
  lanzarConfeti();
  const preguntaContainer = document.querySelector(".pregunta-container");
  preguntaContainer.innerHTML = `
    <div class="respuesta-final">
      <h2>¡Sabía que dirías que sí! 💕</h2>
      <p>Este es el comienzo de algo hermoso.</p>
      <div class="corazon-grande">❤️</div>
    </div>
  `;
}

function revelarPregunta() {
  const btnRevelar = document.getElementById("btnRevelar");
  const preguntaContainer = document.getElementById("preguntaContainer");

  // Ocultar el botón con animación
  btnRevelar.style.transition = "all 0.5s ease";
  btnRevelar.style.opacity = "0";
  btnRevelar.style.transform = "scale(0.8)";

  setTimeout(() => {
    btnRevelar.style.display = "none";
    // Mostrar la pregunta con animación
    preguntaContainer.classList.remove("oculta");
    preguntaContainer.classList.add("visible");
    // Hacer scroll suave hacia la pregunta
    preguntaContainer.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 500);
}

function lanzarConfeti() {
  const colores = ["#e94560", "#ff6b9d", "#ffd700", "#ff69b4", "#ff1493"];
  for (let i = 0; i < 100; i++) {
    const confeti = document.createElement("div");
    confeti.style.position = "fixed";
    confeti.style.left = Math.random() * 100 + "vw";
    confeti.style.top = "-10px";
    confeti.style.width = "10px";
    confeti.style.height = "10px";
    confeti.style.backgroundColor =
      colores[Math.floor(Math.random() * colores.length)];
    confeti.style.zIndex = "9999";
    confeti.style.transition = "all 3s ease-out";
    document.body.appendChild(confeti);
    setTimeout(() => {
      confeti.style.top = "100vh";
      confeti.style.transform = `rotate(${Math.random() * 720}deg)`;
      confeti.style.opacity = "0";
    }, 100);
    setTimeout(() => confeti.remove(), 3100);
  }
}

function mostrarMensajeVacio() {
  loadingDiv.style.display = "none";
  diasContainer.style.display = "block";
  diasContainer.innerHTML =
    '<p class="loading">Aún no hay canciones. Vuelve pronto...</p>';
}

function mostrarError() {
  loadingDiv.style.display = "none";
  errorDiv.style.display = "block";
}

// Manejar botón "no" que se mueve
document.addEventListener("mouseover", (e) => {
  if (e.target.id === "btnNo") {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    e.target.style.transform = `translate(${x}px, ${y}px)`;
  }
});

// Cargar calendario al iniciar
document.addEventListener("DOMContentLoaded", cargarCalendario);

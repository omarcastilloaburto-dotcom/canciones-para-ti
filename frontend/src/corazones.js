// frontend/src/corazones.js
export function iniciarCorazones() {
  const emojis = ["❤️", "💕", "💖", "💗", "💓", "✨"];

  setInterval(() => {
    const corazon = document.createElement("div");
    corazon.className = "corazon-flotante";
    corazon.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Posición horizontal aleatoria
    corazon.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio
    const size = Math.random() * 20 + 10;
    corazon.style.fontSize = size + "px";

    // Duración aleatoria
    const duration = Math.random() * 3 + 4;
    corazon.style.animationDuration = duration + "s";

    document.body.appendChild(corazon);

    // Eliminar después de la animación
    setTimeout(() => {
      corazon.remove();
    }, duration * 1000);
  }, 1000); // Un corazón cada 1.5 segundos
}

// Esperamos que el DOM esté listo (debería ser redundante si usas "defer")
document.addEventListener('DOMContentLoaded', () => {
  const diasEl = document.getElementById('dias');
  const anivEl = document.getElementById('aniversario');
  const corazonesRoot = document.getElementById('corazones');

  if (!diasEl || !anivEl || !corazonesRoot) {
    console.error('Faltan elementos en el DOM: revisa los id="dias", id="aniversario" y id="corazones" en index.html');
    return;
  }

  // 🔹 Mostrar infinito con la palabra "días"
  diasEl.textContent = '∞ ';
  anivEl.textContent = '∞ días';

  // Corazones animados
  function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.className = 'corazon';
    corazon.textContent = '❤';
    corazon.style.left = Math.random() * 100 + 'vw';
    corazon.style.fontSize = (Math.random() * 25 + 12) + 'px';
    corazon.style.animationDuration = (Math.random() * 3 + 4) + 's';
    corazonesRoot.appendChild(corazon);

    // eliminar cuando termine la animación (un poquito más)
    const durMs = parseFloat(corazon.style.animationDuration) * 1000 + 500;
    setTimeout(() => corazon.remove(), durMs);
  }

  setInterval(crearCorazon, 400);
});

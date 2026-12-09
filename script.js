const checks = document.querySelectorAll('.check-row input');
const progressFill = document.getElementById('progress-fill');
const progressLabel = document.getElementById('progress-label');
const message = document.getElementById('check-message');

function updateProgress() {
  const completed = document.querySelectorAll('.check-row input:checked').length;
  progressLabel.textContent = `${completed} de 4`;
  progressFill.style.width = `${completed / checks.length * 100}%`;

  if (completed === 4) {
    message.textContent = '¡Excelente! Completaste tus cuatro hábitos de hoy.';
  } else if (completed > 0) {
    message.textContent = '¡Buen trabajo! Sigue avanzando a tu ritmo.';
  } else {
    message.textContent = 'Cada día es una nueva oportunidad.';
  }
}

checks.forEach(check => check.addEventListener('change', updateProgress));

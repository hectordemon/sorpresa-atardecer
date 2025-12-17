// Fecha de inicio: 18 de noviembre de este año (2025)
// ¡Asegúrate de cambiar el año si no es 2025!
const startDate = new Date("November 18, 2025 00:00:00").getTime();

// Función para actualizar el contador
function updateCountdown() {
    const now = new Date().getTime();
    const distance = now - startDate;

    // Si la fecha es futura, detiene la función para evitar números negativos
    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "Aún no es la fecha :(";
        return;
    }

    // Cálculos de tiempo en milisegundos
    const seconds = Math.floor(distance / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    // Días, horas, minutos y segundos restantes
    const displayDays = days;
    const displayHours = hours % 24;
    const displayMinutes = minutes % 60;
    const displaySeconds = seconds % 60;

    // Mostrar los resultados en los elementos HTML
    document.getElementById("days").innerHTML = displayDays;
    document.getElementById("hours").innerHTML = displayHours;
    document.getElementById("minutes").innerHTML = displayMinutes;
    document.getElementById("seconds").innerHTML = displaySeconds;
}

// Llama a la función al cargar y luego cada segundo (1000ms)
updateCountdown(); // Llamada inicial para evitar un retraso de 1 segundo
setInterval(updateCountdown, 1000);
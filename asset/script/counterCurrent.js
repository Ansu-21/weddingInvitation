function startCountdown(targetDate) {
    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        if (distance < 0) return;
        
        const days = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
        const hours = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        const minutes = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        const seconds = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');
        
        document.getElementById("days").querySelector(".digit").textContent = days;
        document.getElementById("hours").querySelector(".digit").textContent = hours;
        document.getElementById("minutes").querySelector(".digit").textContent = minutes;
        document.getElementById("seconds").querySelector(".digit").textContent = seconds;
    }
    
    setInterval(updateTimer, 1000);
    updateTimer();
}

const targetDate = new Date("2025-12-31T23:59:59").getTime();
startCountdown(targetDate);
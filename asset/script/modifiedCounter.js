 // Set the wedding date (YYYY, MM (0-based), DD)
 const weddingDate = new Date(2025, 5, 1, 0, 0, 0).getTime();

 function updateCountdown() {
     const now = new Date().getTime();
     const timeLeft = weddingDate - now;

     const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
     const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
     const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
     const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

     document.getElementById("days").textContent = days;
     document.getElementById("hours").textContent = hours;
     document.getElementById("minutes").textContent = minutes;
     document.getElementById("seconds").textContent = seconds;

     if (timeLeft < 0) {
         document.querySelector("#wedding-countdown h3").textContent = "The Wedding is Here! 🎉";
         document.getElementById("countdown").style.display = "none";
         document.getElementById("content").innerHTML = "💍❤️💑";
     }
 }

 setInterval(updateCountdown, 1000);
 updateCountdown(); // Initial call
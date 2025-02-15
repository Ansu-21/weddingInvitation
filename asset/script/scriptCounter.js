(function () {
  const second = 1000,
        minute = second * 60,
        hour = minute * 60,
        day = hour * 24;

  // Set target date to May 16 of current year (or next year if already passed)
  let today = new Date();
  let yyyy = today.getFullYear();
  let targetDate = new Date(`05/16/${yyyy} 00:00:00`);
  if (today > targetDate) {
    targetDate = new Date(`05/16/${yyyy + 1} 00:00:00`);
  }
  const countDown = targetDate.getTime();

  // Update countdown every second
  const x = setInterval(updateCountdown, 1000);
  updateCountdown();

  function updateCountdown() {
    const now = new Date().getTime(),
          distance = countDown - now;

    if (distance < 0) {
      document.getElementById("headline").innerText = "It's our Wedding Day!";
      document.getElementById("countdown").style.display = "none";
      document.getElementById("content").style.display = "block";
      clearInterval(x);
      return;
    }

    const d = Math.floor(distance / day),
          h = Math.floor((distance % day) / hour),
          m = Math.floor((distance % hour) / minute),
          s = Math.floor((distance % minute) / second);

    // Update each digit with a flip effect
    flipDigit("days", d);
    flipDigit("hours", h);
    flipDigit("minutes", m);
    flipDigit("seconds", s);
  }

  // Check current value and, if changed, update with flip animation
  function flipDigit(id, newValue) {
    const element = document.getElementById(id);
    if (element.getAttribute("data-current") != newValue) {
      element.setAttribute("data-current", newValue);
      // Update the text and trigger a CSS reflow to restart the animation
      element.innerText = newValue;
      element.classList.remove("flip");
      void element.offsetWidth; // Trigger reflow
      element.classList.add("flip");
    }
  }
}());

  
/* //PARALLAX VERSION 1
document.addEventListener('scroll', function () {
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  parallaxLayers.forEach((layer) => {
    const speed = parseFloat(layer.getAttribute('data-speed'));
    const scale = parseFloat(layer.getAttribute('data-scale')) || 1;
    const posAdjustment = parseFloat(layer.getAttribute('data-pos-adjustment')) || 0; // Default adjustment is 0
    const yPosAdjustment = parseFloat(layer.getAttribute('data-y-pos-adjustment')) || 0; // Default adjustment is 0
    const yPos = -(window.scrollY * speed);

    // Apply transformations and positioning
    layer.style.left = `${posAdjustment}px`; // Horizontal position
    layer.style.top = `${yPosAdjustment + yPos}px`; // Vertical position (initial offset + parallax effect)

    // Apply scaling
    const scaleX = (scale); // Use absolute value for horizontal scaling
    const scaleY = Math.abs(scale); // Use original value for vertical scaling
    layer.style.transform = `scaleX(${scaleX}) scaleY(${scaleY})`;
  });
});
*/
//smooothScrollEffect
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}


//PARALLAX VERSION 2
document.addEventListener('scroll', function () {
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  parallaxLayers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-speed')) || 0.5;
      const scale = parseFloat(layer.getAttribute('data-scale')) || 1;
      const yPosAdjustment = parseFloat(layer.getAttribute('data-y-pos-adjustment')) || 0;
      const yPos = -(window.scrollY * speed) + yPosAdjustment; // Parallax + Initial offset

      // Apply transformations
      layer.style.transform = `translateY(${yPos}px) scale(${Math.abs(scale)})`;
  });
});


function positionFlower() {
  const ampersand = document.querySelector('.ampersand');
  const container = document.querySelector('.coupleData');
  const flowerWrapper = document.querySelector('.flower-wrapper');

  if (ampersand && container && flowerWrapper) {
    const ampRect = ampersand.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // Calculate the vertical center of the ampersand relative to the container
    const ampCenterY = ampRect.top + ampRect.height / 2;
    const containerOffsetY = ampCenterY - containerRect.top;

    // Adjust the flower wrapper's position
    flowerWrapper.style.top = `${containerOffsetY}px`;
  }
}

window.addEventListener('load', positionFlower);
window.addEventListener('resize', positionFlower);



//Background Music Playback
document.addEventListener("DOMContentLoaded", function () {
  const audio = document.getElementById("bg-music");
  const muteButton = document.getElementById("mute-button"); // Get the mute button
  let wasPlaying = false;
  let isMuted = false; // Track mute state

  const playMusic = () => {
    audio.play().catch(() => console.log("Autoplay blocked. Waiting for user interaction."));
  };

  ["click", "touchstart"].forEach(event => document.addEventListener(event, playMusic, { once: true }));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      wasPlaying = !audio.paused;
      audio.pause();
    } else if (wasPlaying && !isMuted) { // Only play if not muted
      audio.play();
    }
  });

  // Mute button functionality
  muteButton.addEventListener('click', () => {
    isMuted = !isMuted;
    audio.muted = isMuted; // Directly set the muted property

    if (isMuted) {
      muteButton.textContent = "Music Off";
      wasPlaying = false; // Optionally: Stop playing when muted
      audio.pause(); // Optionally: Stop playing when muted
    } else {
      muteButton.textContent = "Music On";
      if (document.visibilityState === 'visible') { // Only play if tab is visible
        audio.play().catch(() => console.log("Autoplay blocked or other error.")); // Try to resume, handle potential errors
      }
    }
  });
});







//Loading Screen
window.addEventListener('load', function () {
  document.getElementById('loading-screen').style.display = 'none';
});



//auto open script
/*
function saveToCalendar() {
  const googleCalendarLink = "https://www.google.com/calendar/render?action=TEMPLATE&text=Salma's+Wedding&details=Join%20us%20for%20Salma's%20wedding!&dates=20250820T000000Z/20250820T235900Z&location=https://www.salmawedding.com";
  const googleCalendarIntent = "intent://www.google.com/calendar/render?action=TEMPLATE&text=Salma's%20Wedding&dates=20250820T000000Z/20250820T235900Z&details=Join%20us%20for%20Salma's%20wedding!&location=https://www.salmawedding.com#Intent;package=com.google.android.calendar;scheme=https;end;";
  const icsFileLink = "https://www.salmawedding.com/events/salma-wedding.ics";
  const outlookCalendarLink = "https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&startdt=2025-08-20T00:00:00Z&enddt=2025-08-20T23:59:00Z&subject=Salma%27s%20Wedding&location=https://www.salmawedding.com";
  
  const userAgent = navigator.userAgent.toLowerCase();

  if (/iphone|ipad|mac os/.test(userAgent)) {
      window.location.href = "webcal://www.salmawedding.com/events/salma-wedding.ics"; // Apple Calendar
  } else if (/android/.test(userAgent)) {
      // Try opening Google Calendar via intent
      window.location.href = googleCalendarIntent;
      
      // If Google Calendar is not installed, download ICS file after 2 seconds
      setTimeout(() => {
          window.location.href = icsFileLink;
      }, 2000);
  } else if (/windows/.test(userAgent)) {
      window.location.href = outlookCalendarLink; // Open Outlook
  } else {
      // Default to downloading the ICS file
      window.location.href = icsFileLink;
  }
}*/





// //for timer
// function updateCountdown() {
//   const weddingDate = new Date('August 2, 2025 00:00:00').getTime();
//   const now = new Date().getTime();
//   const timeLeft = weddingDate - now;

//   const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//   const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
//   const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

//   document.getElementById('countdown').innerHTML = 
//       `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
// }

// updateCountdown();
// setInterval(updateCountdown, 1000);

//CountDown Timer
(function () {
  const second = 1000,
        minute = second * 60,
        hour = minute * 60,
        day = hour * 24;
  let today = new Date(),
      dd = String(today.getDate()).padStart(2, "0"),
      mm = String(today.getMonth() + 1).padStart(2, "0"),
      yyyy = today.getFullYear(),
      nextYear = yyyy + 1,
      dayMonth = "09/30/",
      birthday = dayMonth + yyyy;
  
  today = mm + "/" + dd + "/" + yyyy;
  if (today > birthday) {
    birthday = dayMonth + nextYear;
  }
  //end
  
  const countDown = new Date(birthday).getTime(),
      x = setInterval(function() {    

        const now = new Date().getTime(),
              distance = countDown - now;

        document.getElementById("days").innerText = Math.floor(distance / (day)),
          document.getElementById("hours").innerText = Math.floor((distance % (day)) / (hour)),
          document.getElementById("minutes").innerText = Math.floor((distance % (hour)) / (minute)),
          document.getElementById("seconds").innerText = Math.floor((distance % (minute)) / second);

        //do something later when date is reached
        if (distance < 0) {
          document.getElementById("headline").innerText = "It's my Wedding Day!";
          document.getElementById("countdown").style.display = "none";
          document.getElementById("content").style.display = "block";
          clearInterval(x);
        }
        //seconds
      }, 0)
  }());x
  //this is for the scroll thing for NavBar
  //undo these commented files, if you want to see Navbar only visible after first scroll 
//   let lastScrollY = window.scrollY;
// const navBar = document.querySelector(".stickNavBar");

// window.addEventListener("scroll", () => {
//   if (window.scrollY > lastScrollY) {
//     navBar.classList.add("hidden"); // Hide on scroll down
//   } else {
//     navBar.classList.remove("hidden"); // Show on scroll up
//   }
//   lastScrollY = window.scrollY;
// });
document.addEventListener("DOMContentLoaded", function() {
  document.body.style.overflowX = "hidden";
});





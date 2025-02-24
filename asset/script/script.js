//smooothScrollEffect
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}


//PARALLAX EFFECT
document.addEventListener('scroll', function () {
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  parallaxLayers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-speed')) || 0.5;
      const scale = parseFloat(layer.getAttribute('data-scale')) || 1;
      const yPosAdjustment = parseFloat(layer.getAttribute('data-y-pos-adjustment')) || 0;
      const yPos = -(window.scrollY * speed) + yPosAdjustment; // Parallax + Initial offset

      layer.style.transform = `translateY(${yPos}px) scale(${Math.abs(scale)})`;
  });
});


//Flower Positioning
function positionFlower() {
  const ampersand = document.querySelector('.ampersand');
  const container = document.querySelector('.coupleData');
  const flowerWrapper = document.querySelector('.flower-wrapper');

  if (ampersand && container && flowerWrapper) {
    const ampRect = ampersand.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const ampCenterY = ampRect.top + ampRect.height / 2;
    const containerOffsetY = ampCenterY - containerRect.top;

    flowerWrapper.style.top = `${containerOffsetY}px`;
  }
}

window.addEventListener('load', positionFlower);
window.addEventListener('resize', positionFlower);




//Background Music Playback
document.addEventListener("DOMContentLoaded", function () {
  const audio = document.getElementById("bg-music");
  const muteButton = document.getElementById("mute-button");
  let wasPlaying = false;
  let isMuted = false;

  const playMusic = () => {
    audio.play().catch(() => console.log("Autoplay blocked. Waiting for user interaction."));
  };

  playMusic();

  ["click", "touchstart"].forEach(event => document.addEventListener(event, playMusic, { once: true }));


  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      wasPlaying = !audio.paused;
      audio.pause();
    } else if (wasPlaying && !isMuted) {
      audio.play();
    }
  });

  muteButton.addEventListener('click', () => {
    isMuted = !isMuted;
    audio.muted = isMuted;

    if (isMuted) {
      muteButton.textContent = "Music Off";
      wasPlaying = false;
      audio.pause();
      trackButtonClick('music_off','Music Off');
    } 
    else {
      muteButton.textContent = "Music On";
      if (document.visibilityState === 'visible') {
        audio.play().catch(() => console.log("Autoplay blocked or other error."));
      }
      trackButtonClick('music_off','Music On');
    }
  });
});






//Loading Screen
/*window.addEventListener('load', function () {
  document.getElementById('loading-screen').style.display = 'none';
});*/

document.addEventListener("DOMContentLoaded", function () {
  const minLoadingTime = 4000; // Minimum 3 seconds
  const startTime = Date.now();

  // Disable scrolling by preventing body movement
  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden"; // Prevents scrolling on some browsers

  window.onload = function () {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minLoadingTime - elapsedTime);

      setTimeout(() => {
          document.getElementById("loading-screen").style.opacity = "0"; // Fade out effect
          setTimeout(() => {
              document.getElementById("loading-screen").style.display = "none";

              // Re-enable scrolling
              document.body.style.overflow = "auto";
              document.documentElement.style.overflow = "auto"; 
          }, 500); // Wait for fade-out transition (0.5s)
      }, remainingTime);
  };
});








//Navbar Calendar
// Navbar Calendar Function
function saveToCalendar() {
  const googleCalendarURL = "https://calendar.google.com/calendar/u/0/r";
  const icsFileURL = "asset/script/salma-wedding.ics";
  const webcalURL = "webcal://salmawedajmal.netlify.app/asset/script/salma-wedding.ics"; // Webcal for iPhone

  // Detect iPhone or Android
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isAndroid = /Android/.test(navigator.userAgent);

  if (isIOS) {
    window.location.href = webcalURL;
  }
  
  else if (isAndroid) {
    window.open(googleCalendarURL, "_blank");
    setTimeout(() => {
      window.location.href = icsFileURL;
    }, 2000);
  }

  // Other Platforms
  else {
    window.location.href = icsFileURL;
  }
}



// Navbar Call
function call_main_contact() {
  trackButtonClick('navbar_call','Navbar Call Contact')
  window.location.href = "tel:+919942622247";
}



// Mail to Developer
function mailToDeveloper() {
  trackButtonClick('mail_developer',"Contact Development Team");
  window.location.href = "mailto:designs.of.suhail@gmail.com?subject=Looking%20for%20Custom%20Wedding%20Invitations%20%26%20Website%20%E2%80%93%20Let%E2%80%99s%20Chat!&body=Hi%20there%2C%0A%0AI%20hope%20this%20message%20finds%20you%20well!%20My%20name%20is%20%5BYOUR_NAME%5D%2C%20and%20I%E2%80%99m%20currently%20planning%20our%20wedding.%20We%E2%80%99re%20looking%20for%20a%20custom%20wedding%20website%2C%20invitations%2C%20and%20cards%20that%20truly%20reflect%20our%20unique%20style%20and%20vision%20for%20our%20special%20day.%20Our%20event%20is%20scheduled%20for%20%5BEVENT_DATE%5D%2C%20and%20after%20seeing%20your%20work%2C%20we%E2%80%99re%20excited%20to%20explore%20how%20you%20can%20help%20make%20our%20celebration%20even%20more%20memorable.%0A%0ACould%20we%20schedule%20a%20time%20to%20chat%20about%20the%20options%20and%20details%3F%20We%E2%80%99d%20love%20to%20get%20started%20as%20soon%20as%20possible!%0A%0ALooking%20forward%20to%20hearing%20from%20you!%0A%0AWarm%20regards%2C%0A%5BYOUR_NAME%5D";
}




//CountDown Timer
let x;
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
  }());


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




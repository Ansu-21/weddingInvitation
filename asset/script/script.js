//smooothScrollEffect
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}


//PARALLAX EFFECT
function applyParallaxEffect() {
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  parallaxLayers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-speed')) || 0.5;
      const scale = parseFloat(layer.getAttribute('data-scale')) || 1;
      const yPosAdjustment = parseFloat(layer.getAttribute('data-y-pos-adjustment')) || 0;
      const yPos = -(window.scrollY * speed) + yPosAdjustment; // Parallax + Initial offset

      layer.style.transform = `translateY(${yPos}px) scale(${Math.abs(scale)})`;
  });
}
document.addEventListener('scroll', applyParallaxEffect);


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

  //playMusic();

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
document.addEventListener("DOMContentLoaded", function () {
  const minLoadingTime = 1500; 
  const startTime = Date.now();

  // Disable scrolling while loading
  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";

  window.onload = function () {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minLoadingTime - elapsedTime);

      setTimeout(() => {
          const loadingAnimation = document.getElementById("loading-animation");
          const tapMessage = document.getElementById("tap-message");

          // Fade out the loading animation
          loadingAnimation.style.opacity = "0";

          // Ensure the animation disappears before showing the tap message
          setTimeout(() => {
              loadingAnimation.style.display = "none"; // Hide after fade out
              window.scrollTo(0, 0);
              
              // Show the tap message but keep opacity at 0 first
              tapMessage.style.display = "block";
              setTimeout(() => {
                  tapMessage.style.opacity = "1"; // Fade in
              }, 50); // A small delay to allow CSS transition to apply

              applyParallaxEffect(); // Run your parallax effect
          }, 500); // Wait for fade-out duration

          // Handle user tap to remove the loading screen
          document.getElementById("loading-screen").addEventListener("click", function () {
              this.style.opacity = "0"; // Fade out effect

              setTimeout(() => {
                  this.style.display = "none";

                  // Re-enable scrolling
                  document.body.style.overflow = "auto";
                  document.documentElement.style.overflow = "auto";
                  allowSwipeUpAnim = true;
                  startSwipeUpTimerAtStart();

              }, 500);
          });
      }, remainingTime);
  };
});



//Swipe Up Effect
let riveInstance = null;
let timerWait = 5000; 
let swipeUpDiv = document.getElementById("swipe-up");
let allowSwipeUpAnim = false;
let stopSwipeUpAnimFully = false;
let timeout;

document.addEventListener("DOMContentLoaded", () => {
  swipeUpDiv = document.getElementById("swipe-up");

  riveInstance = new rive.Rive({
    src: "./asset/script/swipeup.riv", 
    canvas: document.getElementById("swipe-up-animation"),
    autoplay: false, 
    stateMachines: "LeftSwipe",
    clearCanvas: false, 
  });
});

function startSwipeUpTimerAtStart() {
  resetTimer();

  // Reset timer when user scrolls
  window.addEventListener("scroll", () => {
    hideSwipeUp();
    resetTimer();
  });
}

function showSwipeUp() {
  if (!allowSwipeUpAnim)
    return;

  if(stopSwipeUpAnimFully)
    return;

  if(window.innerWidth <= 768)

  swipeUpDiv.style.display = "block"; 

  setTimeout(() => {
    swipeUpDiv.style.opacity = "1"; 
  }, 10);

  setTimeout(() => {
    riveInstance.play();
  }, 100); 
}

function hideSwipeUp() {
  swipeUpDiv.style.opacity = "0"; 

  setTimeout(() => {
    swipeUpDiv.style.display = "none";
  }, 500); 


  riveInstance.pause();
}

function resetTimer() {
  clearTimeout(timeout); // Always clear the existing timeout first

  if ((!allowSwipeUpAnim) )
    return; // Stop execution if the animation is not allowed

  timeout = setTimeout(showSwipeUp, timerWait);
}

function setAllowSwipeUpAnim(value) {
  //console.log("setAllowSwipeUpAnim  => ", value);
  if(allowSwipeUpAnim === value)
    return;
  
  allowSwipeUpAnim = value;
  if (allowSwipeUpAnim)
  {
    resetTimer();
    //showSwipeUp();
  }

  else
  {
    clearTimeout(timeout);
    hideSwipeUp();
  }
}

function observeSwipeUpAnimStopFully() {
  const considered_div = document.getElementById("coupleMainData");

  if (!considered_div)
    return; 

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        stopSwipeUpAnimFully = true;
        riveInstance.stop();
        //console.log("main section only 20% visible. turn off swipe animation entirely");
      } 
    });
  }, { threshold: 0.2 }); // Adjust threshold if needed (0.3 means 30% visible)

  observer.observe(considered_div);
}

document.addEventListener("DOMContentLoaded", observeSwipeUpAnimStopFully);






//Event Constants
const eventDate = {
  wedding: "2025-04-17T07:30:00Z",
  nikkah: "2025-04-17T09:30:00Z",
  reception: "2025-05-10T07:30:00Z",
}

const locationLinks = {
  wedding: "https://maps.app.goo.gl/EhKpggvHW4sB6oMG7",
  nikkah: "https://maps.app.goo.gl/2d5wVLg2mWDtQWGg7",
  reception: "https://maps.app.goo.gl/G27e15cDi4NNiQ4x5",
};

const googleCalendarLinks = {
  wedding: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Salma+weds+Ajmal+-+Wedding+Day&details=Join+us+for+the+Wedding+of+Salma+%26+Ajmal%21&location=Ferry+Land%2C+Karuvanthiruthy+Paalam%2C+Karuvanthiruthy%2C+Kozhikode%2C+Kerala+-+673+301+%28http%3A%2F%2Fgoogleusercontent.com%2Fmaps.google.com%2F0%29&dates=20250417T053000Z%2F20250417T093000Z&ctz=UTC&reminders=1",
  nikkah: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Salma+weds+Ajmal+-+Nikkah&details=Join+us+for+the+Nikkah+of+Salma+%26+Ajmal%21&location=Kandram+Juma-ath+Masjid+Chaliyam%2C+Ferry+Land%2C+Karuvanthiruthy+Paalam%2C+Karuvanthiruthy%2C+Kozhikode%2C+Kerala+-+673+301+%28https%3A%2F%2Fmaps.app.goo.gl%2F2d5wVLg2mWDtQWGg7%29&dates=20250417T073000Z%2F20250417T080000Z&ctz=UTC&reminders=1",
  reception: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Salma%20weds%20Ajmal%20-%20Reception&dates=20250510T053000Z/20250510T093000Z&details=Join%20us%20for%20the%20Reception%20of%20Salma%20%26%20Ajmal!&location=Sri%20Prakash%20Mahal,%20Ariyamangalam,%20Trichy&ctz=Asia/Kolkata",
};

function addToCalen(event){
  if (googleCalendarLinks[event]) {
    window.location.href = googleCalendarLinks[event]; 
  }
}

function showLocation(event) {
  if (locationLinks[event]) {
    window.open(locationLinks[event], '_blank');
  }
}


//Navbar Calendar
function saveToCalendar() {

  const icsFileURL = "asset/script/salma-wedding.ics";
  const webcalURL = "webcal://salmawedajmal.netlify.app/asset/script/salma-wedding.ics"; // Webcal for iPhone

  // Detect iPhone or Android
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isAndroid = /Android/.test(navigator.userAgent);

  if (isIOS) {
    window.location.href = webcalURL;
  }
  
  else if (isAndroid) {
    
    window.open(googleCalendarLinks[dateBasedEventConfiguration()], "_blank");
    /*setTimeout(() => {
      window.location.href = icsFileURL;
    }, 2000);*/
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


//Determine Event based on date and time
function dateBasedEventConfiguration() {
  let now = new Date();
  let nowIST = new Date(now.getTime() + (5.5 * 60 * 60 * 1000)); // Convert to IST

  let targetDate1 = new Date(new Date(eventDate['wedding']).getTime() - (1 * 60 * 1000));
  let targetDate2 = new Date(new Date(eventDate['nikkah']).getTime() - (1 * 60 * 1000));

  if (nowIST < targetDate1) {
    return 'wedding';
  }
  else if (nowIST < targetDate2) {
    return 'nikkah';
  }
  else {
    return 'reception';
  }
}





//CountDown Timer
let x;
(function () {
  const second = 1000,
        minute = second * 60,
        hour = minute * 60,
        day = hour * 24;

  const activeEventDate = new Date(eventDate[dateBasedEventConfiguration()]).getTime(); 

  const x = setInterval(function() {    
    const now = new Date().getTime(),
          distance = activeEventDate - now;

    const days = Math.floor(distance / (day));
    const hours = Math.floor((distance % (day)) / (hour));
    const minutes = Math.floor((distance % (hour)) / (minute));
    const seconds = Math.floor((distance % (minute)) / second);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    document.querySelector("#days + .countdown-text").innerText = days === 1 ? "Day" : "Days";
    document.querySelector("#hours + .countdown-text").innerText = hours === 1 ? "Hour" : "Hours";
    document.querySelector("#minutes + .countdown-text").innerText = minutes === 1 ? "Minute" : "Minutes";
    document.querySelector("#seconds + .countdown-text").innerText = seconds === 1 ? "Second" : "Seconds";

    // Check if the countdown is finished
    if (distance < 0) {
      document.getElementById("countdown").style.display = "none";
      document.getElementById("content").style.display = "block";
      clearInterval(x);
    }
  }, 1000); 
}());





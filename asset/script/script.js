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



//Positioning the Flower centered to the text
function positionFlower() {
  // Get the ampersand element
  const ampersand = document.querySelector('.ampersand');
  // Get the container (coupleData) element
  const container = document.querySelector('.coupleData');
  // Get the flower image element
  const flower = document.querySelector('.flower-wrapper');

  if (ampersand && container && flower) {
    // Get bounding rectangle for the ampersand
    const ampRect = ampersand.getBoundingClientRect();
    // Get bounding rectangle for the container
    const containerRect = container.getBoundingClientRect();

    // Calculate the vertical center of the ampersand relative to the container
    const ampCenterY = ampRect.top + ampRect.height / 2;
    const containerOffsetY = ampCenterY - containerRect.top - 255;
    console.log(containerOffsetY)

    // Set the flower image top so that its center aligns with the ampersand's center.
    // If your flower image's height is known, you can adjust accordingly.
    // For now, we assume the image is centered via translateY(-50%)
    flower.style.top = `${containerOffsetY}px`;
  }
}

// Run on load and on resize (to adapt to different devices)
window.addEventListener('load', positionFlower);
window.addEventListener('resize', positionFlower);


// Background Music Playback
document.addEventListener("DOMContentLoaded", function () {
  const audio = document.getElementById("bg-music");

  // Try to autoplay, but some browsers block it
  const playMusic = () => {
    audio.play().catch(() => {
      console.log("Autoplay blocked. Waiting for user interaction.");
    });
  };

  // Play on first user interaction (click or touch)
  document.addEventListener("click", playMusic, { once: true });
  document.addEventListener("touchstart", playMusic, { once: true });
});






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
document.addEventListener('scroll', function () {
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
  
    parallaxLayers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-speed'));
      const scale = parseFloat(layer.getAttribute('data-scale')) || 1;
      const spacing = parseFloat(layer.getAttribute('data-spacing')) || 0; // Default spacing is 0
      const xPosition = layer.getAttribute('data-x-position'); // left, center, or right
      const yPos = -(window.scrollY * speed);
  
      // Calculate the left position based on data-x-position and data-spacing
      let leftPosition;
  
      if (xPosition === 'left') {
        leftPosition = spacing; // Offset from the left viewport
      } else if (xPosition === 'center') {
        leftPosition = (window.innerWidth / 2) + spacing; // Offset from the center
      } else if (xPosition === 'right') {
        leftPosition = window.innerWidth + spacing; // Offset from the right viewport
      }
  
      // Apply transformations and positioning
      layer.style.left = `${leftPosition}px`;
      layer.style.transform = `translateY(${yPos}px) scale(${scale})`;
    });
  });
  //for the letter popUp
  function showPopup() {
    setTimeout(()=>{
      document.getElementById('popup').style.display = 'none';
    },3000)
    document.getElementById('popup').style.display = 'block';
}
function closePopup() {
    document.getElementById('popup').style.display = 'none';
}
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
  }());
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
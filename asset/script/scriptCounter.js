  const countDown = () => {
    const launchDate = new Date('31 July, 2022 00:00:00').getTime();
    const presentDate = new Date().getTime();
    const gap = launchDate - presentDate;
  
    const second = 1000;
    const minute = 60 * second;
    const hour = 60 * minute;
    const day = 24 * hour;
  
    const dayText = Math.floor(gap / day);
    const hourText = Math.floor((gap % day) / hour);
    const minuteText = Math.floor((gap % hour) / minute);
    const secondText = Math.floor((gap % minute) / second);
  
    document.querySelector('.day').textContent = dayText;
    document.querySelector('.hour').textContent = hourText;
    document.querySelector('.minute').textContent = minuteText;
    document.querySelector('.second').textContent = secondText;
  };
  
  setInterval(countDown, 1000);
  
let time = document.getElementById('time');

setInterval(()=>{

    time.textContent = new Date().toLocaleTimeString();
} , 1000)
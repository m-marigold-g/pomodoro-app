const canvas = document.getElementById('rectangle');
const rc = rough.canvas(canvas);
rc.rectangle(50, 25, 300, 150, { stroke: '#e1525b', roughness: 1 });

fetch("https://dummyjson.com/quotes/random")
  .then(res => res.json())
  .then(data => {
    document.getElementById("quote").textContent = data.quote;
  })
  .catch(error => {
    console.error("Failed to fetch quote:", error);
    document.getElementById("quote").textContent = "No quote could be found";
  });

const Hours = document.getElementById('hours');
const Minutes = document.getElementById('minutes');
const Seconds = document.getElementById('seconds');

let totalSeconds = 1800;
let timer;

function showTime() {
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor(totalSeconds / 60) % 60;
  let seconds = totalSeconds % 60;
  
  Hours.textContent = hours.toString().padStart(2, '0');
  Minutes.textContent = minutes.toString().padStart(2, '0');
  Seconds.textContent = seconds.toString().padStart(2, '0');
}

function countdown() {
  totalSeconds = totalSeconds - 1;
  showTime();
  
  if (totalSeconds === 0) {
    clearInterval(timer);
    endSound();
    alert("Time for a break!");
    document.getElementById('startBreak').style.display = 'block';
  
    
  }
  
  
  
}

document.getElementById('start').onclick = function() {
  clearInterval(timer);
  timer = setInterval(countdown, 1000);
};

document.getElementById('pause').onclick = function() {
  clearInterval(timer);
};

document.getElementById('reset').onclick = function() {
  clearInterval(timer);
  totalSeconds = 1800;
  showTime();
}

document.getElementById('startBreak').onclick = function(){
  totalSeconds = 300;
  showTime();
  timer = setInterval(countdown, 1000);
}

function endSound() {
  const audio = new Audio('../assets/tone.wav');
  audio.play().catch(e => console.log('Could not play sound', e));
};
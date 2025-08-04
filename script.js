const play = document.getElementById('play');
const wheelContainer = document.getElementById('wheel-container');
const canvas = document.getElementById('wheel');
const result = document.getElementById('result');
const ctx = canvas.getContext('2d');
const segments = ["CADEAU", "PERDU", "CADEAU", "PERDU", "CADEAU", "PERDU"];
const colors = ["#4CAF50", "#e53935", "#4CAF50", "#e53935", "#4CAF50", "#e53935"];
const degPerSegment = 360 / segments.length;

let angle = 0;
let spinning = false;

function drawWheel() {
  const radius = canvas.width / 2;
  for (let i = 0; i < segments.length; i++) {
    const startAngle = (angle + i * degPerSegment) * Math.PI / 180;
    const endAngle = (angle + (i + 1) * degPerSegment) * Math.PI / 180;

    ctx.beginPath();
    ctx.moveTo(radius, radius);
    ctx.arc(radius, radius, radius, startAngle, endAngle);
    ctx.fillStyle = colors[i];
    ctx.fill();
    ctx.save();
    ctx.translate(radius, radius);
    ctx.rotate((startAngle + endAngle) / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px Arial";
    ctx.fillText(segments[i], radius - 10, 5);
    ctx.restore();
  }
}

function spin() {
  let rotation = 0;
  let step = 20;
  const duration = 2000;
  const total = 360 * 5 + 60; // Ensure landing on "CADEAU"
  const interval = setInterval(() => {
    rotation += step;
    angle = rotation % 360;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawWheel();
    if (rotation >= total) {
      clearInterval(interval);
      result.classList.remove('hide');
      spinning = false;
    }
  }, 30);
}

play.addEventListener('click', () => {
  window.open("https://g.page/r/CbXndbQYsXshEAE/review", "_blank");
  setTimeout(() => {
    play.classList.add('hide');
    wheelContainer.classList.remove('hide');
    spin();
  }, 5000);
});

drawWheel();
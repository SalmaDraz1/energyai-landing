/* Background Nodes + Lines */
const canvas = document.getElementById("hero-bg");
const ctx = canvas.getContext("2d");

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

// keep your particle/drawing logic the same


let width, height, nodes;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  initNodes();
}

window.addEventListener("resize", resizeCanvas);

function initNodes() {
  nodes = [];
  for (let i = 0; i < 60; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, width, height);

  // Draw nodes
  ctx.fillStyle = "#00000011";
  nodes.forEach(node => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw connecting lines
  ctx.strokeStyle = "rgba(0, 0, 0, 0.03)";
  ctx.lineWidth = 1;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      let dx = nodes[i].x - nodes[j].x;
      let dy = nodes[i].y - nodes[j].y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // Update node positions
  nodes.forEach(node => {
    node.x += node.vx;
    node.y += node.vy;
    if (node.x < 0 || node.x > width) node.vx *= -1;
    if (node.y < 0 || node.y > height) node.vy *= -1;
  });

  requestAnimationFrame(draw);
}

resizeCanvas();
draw();

/* Typing effect for agent message */
const text = "Predicted +12% efficiency using solar balancing.";
const agentText = document.getElementById("agent-text");
let i = 0;

function typeEffect() {
  if (i < text.length) {
    agentText.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 40); // typing speed
  }
}

window.onload = typeEffect;

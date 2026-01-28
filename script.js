// Custom Cursor
const cursor = document.createElement('div');
const cursorFollower = document.createElement('div');
cursor.className = 'cursor';
cursorFollower.className = 'cursor-follower';
document.body.appendChild(cursor);
document.body.appendChild(cursorFollower);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function updateCursor() {
  cursorX += (mouseX - cursorX) * 0.1;
  cursorY += (mouseY - cursorY) * 0.1;

  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  cursorFollower.style.left = mouseX + 'px';
  cursorFollower.style.top = mouseY + 'px';

  requestAnimationFrame(updateCursor);
}
updateCursor();

// Cursor hover effects
document.querySelectorAll('a, button, .skill, .highlight-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('cursor-hover');
    cursorFollower.classList.add('cursor-follower-hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('cursor-hover');
    cursorFollower.classList.remove('cursor-follower-hover');
  });
});

// Active navigation highlighting
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");
  const headerHeight = document.querySelector("header").offsetHeight;

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - headerHeight - 100;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Intersection Observer for advanced animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0) scale(1)";
    }
  });
}, observerOptions);

// Observe sections for advanced fade-in animation
document.querySelectorAll("section").forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(50px) scale(0.95)";
  section.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
  observer.observe(section);
});

// Advanced typing animation for hero text
const heroText = document.querySelector(".hero h1");
const originalText = heroText.textContent;
heroText.textContent = "";

let i = 0;
function typeWriter() {
  if (i < originalText.length) {
    heroText.textContent += originalText.charAt(i);
    i++;
    setTimeout(typeWriter, 150);
  } else {
    // Add blinking cursor effect
    heroText.innerHTML += '<span class="cursor-blink">|</span>';
  }
}

// Start typing animation after a delay
setTimeout(typeWriter, 500);

// Enhanced particle effect for background
function createParticles() {
  const body = document.body;
  for (let i = 0; i < 100; i++) {
    const particle = document.createElement("div");
    particle.className = "bg-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 20 + "s";
    particle.style.animationDuration = (Math.random() * 10 + 20) + "s";
    body.appendChild(particle);
  }
}

createParticles();

// Add particle styles dynamically
const particleStyles = `
  .bg-particle {
    position: fixed;
    width: 2px;
    height: 2px;
    background: rgba(102, 126, 234, 0.15);
    border-radius: 50%;
    pointer-events: none;
    animation: float-particle linear infinite;
    z-index: -1;
  }

  @keyframes float-particle {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 0.4;
    }
    90% {
      opacity: 0.4;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
`;

const styleSheet = document.createElement("style");
styleSheet.textContent = particleStyles;
document.head.appendChild(styleSheet);

// Scroll progress indicator
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

const progressStyles = `
  .scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    z-index: 1001;
    transition: width 0.3s ease;
  }
`;

const progressStyleSheet = document.createElement("style");
progressStyleSheet.textContent = progressStyles;
document.head.appendChild(progressStyleSheet);

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + "%";
});

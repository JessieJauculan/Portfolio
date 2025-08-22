// Little star animation effect for interactivity
document.addEventListener("mousemove", function(e) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = `${e.pageX}px`;
    star.style.top = `${e.pageY}px`;
    document.body.appendChild(star);
  
    setTimeout(() => {
      star.remove();
    }, 1500);
  });
  
  // Style stars via JS-injected CSS
  const style = document.createElement('style');
  style.textContent = `
  .star {
    position: absolute;
    width: 5px;
    height: 5px;
    background: white;
    border-radius: 50%;
    pointer-events: none;
    box-shadow: 0 0 10px #fff;
    animation: fadeOut 1.5s forwards;
  }
  @keyframes fadeOut {
    to { opacity: 0; transform: scale(2); }
  }
  `;
  document.head.appendChild(style);
  
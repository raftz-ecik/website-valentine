// Global Variables
let userName = "";

// Index.html Logic
if (document.getElementById("submitName")) {
  document.getElementById("submitName").addEventListener("click", function () {
    userName = document.getElementById("nameInput").value.trim();
    if (userName) {
      document.getElementById("step1").classList.add("hidden");
      document.getElementById("step2").classList.remove("hidden");
      document.getElementById("greeting").textContent =
        `oke ${userName}, aku ingin menanyakan sesuatu`;
    }
  });

  document.getElementById("askButton").addEventListener("click", function () {
    document.getElementById("step2").classList.add("hidden");
    document.getElementById("step3").classList.remove("hidden");
  });

  document.getElementById("yesButton").addEventListener("click", function () {
    document.getElementById("step3").classList.add("hidden");
    document.getElementById("step4").classList.remove("hidden");
  });

  document.getElementById("noButton").addEventListener("mouseover", moveButton);
  document
    .getElementById("noButton")
    .addEventListener("touchstart", moveButton);

  function moveButton() {
    const button = document.getElementById("noButton");
    const viewportWidth = window.innerWidth - 100;
    const viewportHeight = window.innerHeight - 100;
    const randomX = Math.random() * viewportWidth;
    const randomY = Math.random() * viewportHeight;
    button.style.position = "absolute";
    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
  }

  document.getElementById("nextButton").addEventListener("click", function () {
    window.location.href = "halaman2.html";
  });
}

// Page2.html Logic
if (document.getElementById("nextToPage3")) {
  document.getElementById("nextToPage3").addEventListener("click", function () {
    window.location.href = "halaman3.html";
  });
}

// Page3.html Logic
if (document.querySelector(".memory-section")) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.5 },
  );

  document.querySelectorAll(".fade-in").forEach((section) => {
    observer.observe(section);
  });

  document.getElementById("nextToPage4").addEventListener("click", function () {
    window.location.href = "halaman4.html";
  });
}

// Page4.html Logic
if (document.getElementById("romanticText")) {
  const text = `
        Sayangku, dari hari pertama kita bertemu, aku tahu bahwa kamu adalah orang yang tepat untukku. Kamu membuat hidupku penuh warna dan kebahagiaan. Setiap momen bersamamu adalah anugerah yang tak ternilai.
        
        Aku ingin berjanji padamu bahwa aku akan selalu ada di sampingmu, melalui suka dan duka. Kamu adalah cinta sejati bagiku, dan aku tidak bisa membayangkan hidup tanpa dirimu.
        
        Terima kasih telah menerima cintaku. Aku mencintaimu lebih dari kata-kata bisa ungkapkan. Selamanya, kamu adalah milikku. ❤️💕💖
    `;
  const element = document.getElementById("romanticText");
  let index = 0;

  function typeWriter() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeWriter, 50);
    }
  }
  typeWriter();
}
const loveContainer = document.querySelector(".love-rain");

function createLove() {
  const love = document.createElement("div");
  love.classList.add("love");
  love.innerHTML = "💗";

  love.style.left = Math.random() * 100 + "vw";
  love.style.fontSize = Math.random() * 20 + 15 + "px";
  love.style.animationDuration = Math.random() * 3 + 3 + "s";

  loveContainer.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 6000);
}

setInterval(createLove, 200);

const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

let isJumping = false;

function jump() {
  if (isJumping) return; // يمنع القفز مرتين
  isJumping = true;
  let position = 0;
  
  // الصعود
  let upInterval = setInterval(() => {
    if (position >= 120) {
      clearInterval(upInterval);
      // النزول
      let downInterval = setInterval(() => {
        if (position <= 0) {
          clearInterval(downInterval);
          isJumping = false;
        }
        position -= 5;
        dino.style.bottom = position + "px";
      }, 20);
    }
    position += 5;
    dino.style.bottom = position + "px";
  }, 20);
}

// عند الضغط على المسافة
document.addEventListener("keydown", e => {
  if (e.code === "Space") jump();
});

// حركة المباني
let cactusPosition = 600;
function moveCactus() {
  cactusPosition -= 5;
  if (cactusPosition < -30) {
    cactusPosition = 600;
    cactus.style.height = (40 + Math.random() * 80) + "px"; // تغيير ارتفاع المبنى عشوائي
  }
  cactus.style.left = cactusPosition + "px";

  // التحقق من التصادم
  let dinoBottom = parseInt(window.getComputedStyle(dino).bottom);
  if (cactusPosition > 50 && cactusPosition < 90 && dinoBottom < parseInt(cactus.style.height)) {
    alert("انتهت اللعبة!");
    cactusPosition = 600;
  }

  requestAnimationFrame(moveCactus);
}
moveCactus();

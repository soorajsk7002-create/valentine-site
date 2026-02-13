function goToSlide(number) {

  // Play cute sound
  const sound = document.getElementById("yesSound");
  sound.currentTime = 0;
  sound.play();

  document.querySelectorAll(".slide").forEach(slide => {
    slide.classList.remove("active");
  });

  document.getElementById("slide" + number).classList.add("active");
}
function celebrate() {

  // Play pop sound
  const pop = document.getElementById("yesSound");
  pop.currentTime = 0;
  pop.play();

  // Play shinchan voice
  const voice = document.getElementById("shinchanSound");
  voice.currentTime = 0;
  voice.play();

  // Screen bounce
  document.body.classList.add("bounce");
  setTimeout(() => {
    document.body.classList.remove("bounce");
  }, 600);

  // Confetti burst
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#ff4fa3', '#ff8ac6', '#ff69b4', '#ff1493']
  });

  setTimeout(() => {
    confetti({
      particleCount: 200,
      spread: 140,
      origin: { y: 0.5 },
      colors: ['#ff4fa3', '#ff8ac6', '#ff69b4', '#ff1493']
    });
  }, 400);
}
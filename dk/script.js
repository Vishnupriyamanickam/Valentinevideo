const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const mainCard = document.getElementById("mainCard");
const successCard = document.getElementById("successCard");

// 1. Move the No button when hovered
noBtn.addEventListener("mouseover", () => {
  // Calculate random position within the screen
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

// 2. Show success state when Yes is clicked
yesBtn.addEventListener("click", () => {
  mainCard.classList.add("hidden");
  successCard.classList.remove("hidden");
  createConfetti();
});
// --- NEW CODE START ---

// 3. Logic for the "Type Yes" input
// Make sure these IDs match the HTML I gave you in the previous step
const submitBtn = document.getElementById("submitBtn");
const userInput = document.getElementById("userInput");
const videoLinkContainer = document.getElementById("videoLinkContainer");
const typeSection = document.getElementById("typeSection");

if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    submitBtn.addEventListener("click", function () {
      const input = document.getElementById("userInput").value.toLowerCase();

      if (input === "yes") {
        // Show the video container
        document
          .getElementById("videoLinkContainer")
          .classList.remove("hidden");

        // ADD THIS LINE: Show the gifts!
        document.getElementById("giftSection").style.display = "block";

        // Optional: Hide the input box after success
        document.getElementById("typeSection").style.display = "none";
      } else {
        alert("Please type 'yes' to see your surprise!");
      }
    });
    const value = userInput.value.toLowerCase().trim();

    if (value === "yes") {
      typeSection.classList.add("hidden"); // Hide the input box
      videoLinkContainer.classList.remove("hidden"); // Show the video link

      // Celebration effect when they type it right!
      for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 100);
      }
    } else {
      alert("Please type 'yes' to reveal the surprise! ❤️");
    }
  });
}

// Logic to open the video
const videoTrigger = document.getElementById("videoTrigger");
if (videoTrigger) {
  videoTrigger.addEventListener("click", () => {
    // REPLACE THE LINK BELOW WITH YOUR VIDEO URL
    window.open("yesedit.mp4", "_blank");
  });
}
// Function to handle the gift click actions
function setupGifts() {
  const gift1 = document.getElementById("gift1");
  const gift2 = document.getElementById("gift2");
  const gift3 = document.getElementById("gift3");

  if (gift1) {
    gift1.onclick = () =>
      alert("🎁 Gift 1: You've won a special dinner date! 🍝");
  }
  if (gift2) {
    gift2.onclick = () =>
      alert("🎁 Gift 2: A 'Get out of an argument free' card! 🃏");
  }
  if (gift3) {
    gift3.onclick = () => alert("🎁 Gift 3: One million virtual kisses! 😘");
  }
}

// Call this function inside your submitBtn listener
// after you show the videoLinkContainer
submitBtn.addEventListener("click", () => {
  const value = userInput.value.toLowerCase().trim();
  if (value === "yes") {
    successCard.style.display = "none";
    videoLinkContainer.classList.remove("hidden");
    videoLinkContainer.style.display = "block";

    // ADD THIS LINE HERE:
    setupGifts();

    const vid = document.getElementById("surpriseVideo");
    if (vid) vid.play();
  }
});
submitBtn.addEventListener("click", () => {
  const value = userInput.value.toLowerCase().trim();

  if (value === "yes") {
    // 1. Hide the original text and the cat GIF
    document.querySelector(".success-title").style.display = "none";
    document.querySelector(".success-img").style.display = "none";
    document.getElementById("typeSection").style.display = "none";

    // 2. Show the beautiful Gift Section with the video
    const giftSection = document.getElementById("giftSection");
    giftSection.classList.remove("hidden");

    // 3. Play the video
    const surpriseVideo = document.getElementById("surpriseVideo");
    surpriseVideo.play();

    // 4. Celebration!
    for (let i = 0; i < 30; i++) setTimeout(createHeart, i * 100);
  } else {
    alert("Please type 'yes' to open your gift! 🎁");
  }
});
function openGift() {
  giftCardPage.classList.add("hidden"); // Hide the Gift Boxes
  finalVideoCard.classList.remove("hidden"); // Show the Video page
  surpriseVideo.play(); // Play the video
}
// Add this to the bottom of your script.js
function triggerSurprise() {
  // This function will run when they click the Surprise Visit button
  console.log("Surprise button clicked!");
  // You can redirect them to a new surprise page here:
  // window.location.href = "surprise_map.html";
}
// --- NEW CODE END ---

// 4. Simple floating hearts background generator
function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.opacity = Math.random();
  heart.style.transition = "transform 5s linear, opacity 5s";

  document.getElementById("heartsContainer").appendChild(heart);

  setTimeout(() => {
    heart.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
    heart.style.opacity = "0";
  }, 100);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 300);
function handleYesClick() {
  // 1. Start the music
  var music = document.getElementById("valentineMusic");
  if (music) {
    music.play();
  }

  // 2. Redirect to the new page
  // Make sure you have created 'surprise.html' in the same folder
  window.location.href = "surprise.html";
}

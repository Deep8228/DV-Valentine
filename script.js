// Quote slider
const quotes = document.querySelectorAll(".quote");
const prevBtn = document.getElementById("prevQuote");
const nextBtn = document.getElementById("nextQuote");

let currentIndex = 0;

function showQuote(index) {
  quotes.forEach((q, i) => {
    q.classList.toggle("active", i === index);
  });
}

showQuote(currentIndex);

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % quotes.length;
  showQuote(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + quotes.length) % quotes.length;
  showQuote(currentIndex);
});

// Yes / No interaction
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const finalMessage = document.getElementById("finalMessage");

const noMessages = [
  "Wait… did you misclick, maru cutudu? 😳",
  "No? Are you sure-sure, Vanshika? 🥺",
  "Ouch, that hurts a little 💔",
  "Last chance to fix this answer… 😼",
  "Ok fine, but I still chooses you anyway 😘"
];

let noClickCount = 0;

noBtn.addEventListener("mouseenter", () => {
  noBtn.classList.add("move");
  const offsetX = (Math.random() - 0.5) * 120;
  const offsetY = (Math.random() - 0.5) * 60;
  noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
});

noBtn.addEventListener("mouseleave", () => {
  noBtn.style.transform = "translate(0, 0)";
});

noBtn.addEventListener("click", () => {
  noClickCount++;
  const msgIndex =
    noClickCount - 1 < noMessages.length
      ? noClickCount - 1
      : noMessages.length - 1;
  finalMessage.classList.remove("hidden");
  finalMessage.innerHTML = noMessages[msgIndex];
});

// When she says yes
yesBtn.addEventListener("click", () => {
  yesBtn.disabled = true;
  noBtn.disabled = true;
  yesBtn.textContent = "Yay!!! 💍";
  noBtn.style.opacity = 0.3;

  finalMessage.classList.remove("hidden");
  finalMessage.innerHTML =
    "I knew maru cutudu would say yes 😚💗<br><br>" +
    "I love you truly, madly, deeply, forever yours – Deep ❤️";
});

// Copy link (for sharing)
const copyLinkBtn = document.getElementById("copyLinkBtn");
const copyStatus = document.getElementById("copyStatus");

copyLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copyStatus.textContent = "Link copied! Send it on WhatsApp or Insta 💌";
  } catch (err) {
    copyStatus.textContent =
      "Could not copy automatically, long press the link and copy.";
  }
});

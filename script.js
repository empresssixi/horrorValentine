// Elements
const screamer = document.getElementById("screamer");
const screamSound = document.getElementById("screamSound");
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const ambientSound = document.getElementById("sound"); // laurie.mp3
const goodMusic = document.getElementById("goodMusic"); // end.mp3

// Play ambient sound on first mouse move
document.body.addEventListener("mousemove", () => {
    ambientSound.play();
}, { once: true });

// NO button — soft escaping, easy to catch
noBtn.addEventListener("mouseenter", () => {
    const moveChance = Math.random();
    if (moveChance > 0.4) { // 60% chance to move
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);
        noBtn.style.position = "absolute";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    }
});

// NO button click — triggers screamer
noBtn.addEventListener("click", () => {
    noBtn.style.pointerEvents = "none"; // disable further moves
    screamer.style.display = "block";

    screamSound.currentTime = 0;
    screamSound.play();

    setTimeout(() => {
        document.body.innerHTML = `
            <div style="
                background: #000;
                height:100vh;
                display:flex;
                justify-content:center;
                align-items:center;
                text-align:center;
                color:#b00020;
                font-family:Georgia, serif;
            ">
                <div>
                    <h1>I warned you.</h1>
                    <p>It’s too late now.</p>
                </div>
            </div>
        `;
    }, 1200);
});

// YES button — calm ending with pink background
yesBtn.addEventListener("click", () => {
    // Stop ambient sound
    ambientSound.pause();
    ambientSound.currentTime = 0;

    // Play ending music
    goodMusic.volume = 0.6;
    goodMusic.currentTime = 0;
    goodMusic.play();

    // Remove old card
    const oldCard = document.querySelector(".card");
    if (oldCard) oldCard.remove();

    // Create new Yes content
    const yesDiv = document.createElement("div");
    yesDiv.className = "yes-result";
    yesDiv.innerHTML = `
        <div class="fade-in">
            <h1>You chose well.</h1>
            <p>Congratulations.</p>
            <p style="opacity:0.6; font-size:14px;">You have good taste.</p>
        </div>
    `;

    document.body.appendChild(yesDiv);
});
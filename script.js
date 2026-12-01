document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("blow");
    const flame = document.getElementById("flame");
    const container = document.getElementById("confetti-container");
    const card = document.getElementById("card");

    button.addEventListener("click", () => {
        flame.style.display = "none";

        card.classList.add("show-greeting");

        button.textContent = "Ура! 🎉";
        button.disabled = true;

        const colors = [
            "#ff1744",
            "#ffeb3b",
            "#00e676",
            "#2979ff",
            "#e040fb",
            "#ff9100"
        ];

        for (let i = 0; i < 150; i++) {
            const piece = document.createElement("div");

            piece.className = "confetti";
            piece.style.left = Math.random() * 100 + "vw";
            piece.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDelay = Math.random() * 1.5 + "s";
            piece.style.animationDuration =
                (2 + Math.random() * 2) + "s";

            container.appendChild(piece);

            setTimeout(() => piece.remove(), 5000);
        }
    });
});
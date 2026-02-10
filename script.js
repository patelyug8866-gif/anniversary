document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    let currentPageIndex = 0;

    pages.forEach((page, index) => {
        page.addEventListener('click', () => {
            if (index === currentPageIndex) {
                // Formatting the flip
                page.classList.add('flipped');
                currentPageIndex++;
            } else if (index === currentPageIndex - 1) {
                // Flipping back
                page.classList.remove('flipped');
                currentPageIndex--;
            }
        });
    });

    // Special handling for the last page reset button
    const resetButton = document.getElementById('reset-btn');
    if (resetButton) {
        resetButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent page flip logic from triggering immediately
            pages.forEach(page => {
                page.classList.remove('flipped');
            });
            currentPageIndex = 0;
            // Also reset music to start if needed
            const bgMusic = document.getElementById('bg-music');
            if (bgMusic) {
                bgMusic.currentTime = 0;
                bgMusic.play().catch(e => console.log("Audio play failed on reset:", e));
            }
        });
    }

    // Play music on first interaction (since autoplay is often blocked)
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
        const playAudio = () => {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            document.removeEventListener('click', playAudio);
        };
        document.addEventListener('click', playAudio);
    }
});

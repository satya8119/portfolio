function ChangeAboutMeTexts() {
    const aboutMeTexts = [
        "Tech Enthusiast",
        "Full Stack Java Developer",
        "Full Stack Web Developer",
        "Back-end Developer"
    ];
    const typingSpeed = 100; // milliseconds per character
    const eraseSpeed = 50;   // milliseconds per character during erasing
    const pauseTime = 1000;   // milliseconds to pause between each text change
    const aboutMeElement = document.querySelector('.about-me');

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = aboutMeTexts[textIndex]; // ✅ fixed this line

        // Typing
        if (!isDeleting && charIndex < currentText.length) {
            aboutMeElement.textContent += currentText[charIndex];
            charIndex++;
            setTimeout(type, typingSpeed);
        }
        // Erasing
        else if (isDeleting && charIndex > 0) {
            aboutMeElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(type, eraseSpeed);
        }
        // Switching and restarting
        else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                textIndex = (textIndex + 1) % aboutMeTexts.length;
            }
            setTimeout(type, pauseTime);
        }
    }

    type();
}

ChangeAboutMeTexts();

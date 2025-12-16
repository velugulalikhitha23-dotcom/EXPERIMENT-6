function showGreeting() {
    const name = document.getElementById("username").value;
    const mood = document.getElementById("mood").value;
    const msgBox = document.getElementById("message");

    if (name === "") {
        msgBox.textContent = "Please enter your name!";
        msgBox.classList.add("show");
        return;
    }

    // Get current hour
    const hour = new Date().getHours();
    let timeGreeting = "";

    if (hour < 12) {
        timeGreeting = "Good Morning";
    } else if (hour < 18) {
        timeGreeting = "Good Afternoon";
    } else {
        timeGreeting = "Good Evening";
    }

    // Custom mood messages
    let moodMessage = "";

    if (mood === "happy") moodMessage = "You look cheerful today!";
    if (mood === "excited") moodMessage = "Your energy is amazing!";
    if (mood === "sad") moodMessage = "Hope things get better soon!";
    if (mood === "angry") moodMessage = "Take a deep breath, relax.";

    // Final message
    msgBox.textContent = `${timeGreeting}, ${name}! ${moodMessage}`;

    // Trigger fade + pop animation
    msgBox.classList.remove("show");
    setTimeout(() => msgBox.classList.add("show"), 10);
}

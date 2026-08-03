const rsvpForm = document.getElementById("rsvp-form");
const formResponse = document.getElementById("form-response");

if (rsvpForm) {
    // Add event listener for form submission, prevent reloading.
    rsvpForm.addEventListener("submit", function (event) {
        event.preventDefault();
        //Grab the form data
        const name = document.getElementById("name").value;
        const attending = document.getElementById("attending").value;
        //Response Message
        if(attending === "yes") {
            formResponse.innerText = `Thank you, ${name}, for your RSVP! I can't wait to celebrate with you!`;
            formResponse.style.color = "#4a3b40";
        } else {
            formResponse.innerText = `Thank you, ${name}, for letting us know. I'm sorry you can't make it.`;
            formResponse.style.color = "#9c6c7d";
        }
        // Reset the form after submission
        rsvpForm.reset();
    });
}

const colors = ["#ffeef2", "#a7ffe2", "#fff3cd", "#e2f0cb", "#ffdfd3"];
document.addEventListener("mousemove", function (e) {
    //Make particles.
    const particle = document.createElement("div");
    particle.className = "glitter";
    document.body.appendChild(particle);
    //Random color and characteristics for the particle.
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.backgroundColor = color;
    particle.style.left = e.clientX + "px";
    particle.style.top = e.clientY + "px";
    //Floating and fading effect for the particle.
    // Random horizontal movement
    const randomX = (Math.random() - 0.5) * 60;
    particle.style.setProperty('--x', `${randomX}px`);
    //Remove the particle after the animation.
    setTimeout(() => {
        particle.remove();
    }, 1000);
});
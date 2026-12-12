document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("message").innerHTML =
        "🎀 Congratulations, " + name +
        "! Your registration was successful.";

    this.reset();
});
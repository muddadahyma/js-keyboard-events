const inputField = document.getElementById("myInput");
const outputDiv = document.getElementById("output");

inputField.addEventListener("keydown", function(event) {
    outputDiv.innerText = `Key Down: ${event.key}`;
    outputDiv.style.color = "blue";
});

inputField.addEventListener("keyup", function(event) {
    outputDiv.innerText = `Key Up: ${event.key}`;
    outputDiv.style.color = "green";
});

window.addEventListener("keydown", function(event) {
    console.log(`Global Key Down detected: ${event.key}`);
});

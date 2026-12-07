const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("blue-theme");

    if (document.body.classList.contains("blue-theme")) {
        themeButton.textContent = "Change to Purple";
    } else {
        themeButton.textContent = "Change to Blue";
    }
});

function updateTime() {
    const now = new Date();

    document.getElementById("datetime").textContent =
        now.toLocaleString("en-PH", {
            dateStyle: "full",
            timeStyle: "medium"
        });
}

updateTime();

setInterval(updateTime, 1000);

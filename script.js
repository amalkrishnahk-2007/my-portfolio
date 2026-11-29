// Welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to Amal Krishna K.'s Portfolio!");
});

// Explore More button functionality
document.addEventListener("DOMContentLoaded", function () {
    const exploreButton = document.querySelector(".hero button");

    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            document.querySelector("#about").scrollIntoView({
                behavior: "smooth"
            });
        });
    }
});
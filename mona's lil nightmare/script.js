function openGift() {
    const gift = document.getElementById("gift");

    gift.classList.remove("hidden");

    gift.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function toggleMusic() {
    const music = document.getElementById("music");

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

function celebrate() {
    const music = document.getElementById("music");
    const birthdaySong = document.getElementById("birthdaySong");
    const cake = document.getElementById("birthdayCake");

    // Stop the original website music
    music.pause();

    // Show the birthday cake
    cake.classList.remove("hidden");

    // Reset the candles
    document.querySelector(".cake").classList.remove("extinguished");

    // Show the blow button
    document.getElementById("blowButton").style.display = "inline-block";

    // Reset the messages
    document.getElementById("wishText").innerHTML =
        "Close your eyes and make a wish ♡";

    document.getElementById("finalMessage").innerHTML = "";

    // Play birthday music
    birthdaySong.currentTime = 0;
    birthdaySong.play().catch(error => {
        console.log("Birthday music could not play:", error);
    });

    cake.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function blowCandles() {
    const birthdaySong = document.getElementById("birthdaySong");
    const applause = document.getElementById("applause");

    // Extinguish the candles
    document.querySelector(".cake").classList.add("extinguished");

    // Stop birthday music
    birthdaySong.pause();
    birthdaySong.currentTime = 0;

    // Play applause
    applause.currentTime = 0;
    applause.play().catch(error => {
        console.log("Applause could not play:", error);
    });

    // Update messages
    document.getElementById("wishText").innerHTML =
        "YOU DID IT!! ♡";

    document.getElementById("blowButton").style.display = "none";

    document.getElementById("finalMessage").innerHTML =
        "HAPPY BIRTHDAY MONA!! 🎀<br> I HOPE YOUR WISH COMES TRUE ♡";
}

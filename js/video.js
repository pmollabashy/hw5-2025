var video;

window.addEventListener("load", function() {
    console.log("Good job opening the window");

    video = document.querySelector("#player1");

    video.autoplay = false;
    console.log("autoplay is set to " + video.autoplay);
    video.loop = false;
    console.log("loop is set to " + video.loop);

    function updateVolumeDisplay() {
        document.querySelector("#volume").textContent = Math.round(video.volume * 100) + "%";
    }

    document.querySelector("#play").addEventListener("click", function() {
        video.play();
        updateVolumeDisplay();
        console.log("Play Video");
    });

    document.querySelector("#pause").addEventListener("click", function() {
        video.pause();
        console.log("Pause Video");
    });

    document.querySelector("#slower").addEventListener("click", function() {
        video.playbackRate *= 0.9; // slow by 10%
        console.log("New speed is " + video.playbackRate);
    });

    document.querySelector("#faster").addEventListener("click", function() {
        video.playbackRate /= 0.9; // speed up by reciprocal
        console.log("New speed is " + video.playbackRate);
    });

    document.querySelector("#skip").addEventListener("click", function() {
        if (video.currentTime + 10 >= video.duration) {
            video.currentTime = 0;
        } else {
            video.currentTime += 10;
        }
        console.log("Current location " + video.currentTime);
    });

    document.querySelector("#mute").addEventListener("click", function() {
        video.muted = !video.muted;
        // Update button text
        this.textContent = video.muted ? "Unmute" : "Mute";
        console.log("Muted: " + video.muted);
    });

    var slider = document.querySelector("#slider");
    slider.addEventListener("input", function() {
        video.volume = this.value / 100;
        updateVolumeDisplay();
    });

    updateVolumeDisplay();

    document.querySelector("#vintage").addEventListener("click", function() {
        video.classList.add("oldSchool");
        console.log("Applied oldSchool style");
    });

    document.querySelector("#orig").addEventListener("click", function() {
        video.classList.remove("oldSchool");
        console.log("Removed oldSchool style");
    });
});
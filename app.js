// 1. Songs Data

const songs = [
    {
        title: "Tu Mileya",
        artist: "Darshan Rawal",
        image: "assets/darshan.jpg",
        audio: "assets/Tu Mileya.mp3"
    },
    {
        title: "Chori Kiya re Jiya",
        artist: "Rahat Fateh",
        image: "assets/rahat.jpg",
        audio: "assets/Dabang-2.mp3"
    },
    {
        title: "Zaroori tha",
        artist: "Rahat Fateh",
        image: "assets/rahat2.jpg",
        audio: "assets/Back2-Love.mp3"
    },
    {
        title: "Tumne Jab Zulf e Pareshan",
        artist: "Nusrat Fateh",
        image: "assets/Nusrat Fateh.jpg",
        audio: "assets/Tumne Jab Zulf.mp3"
    },
    {
        title: "Saiyara",
        artist: "Saiyara",
        image: "assets/saiayara.jpg",
        audio: "assets/saiyara.mp3"
    },
    {
        title: "Himalya Putra",
        artist: "Himalya",
        image: "assets/himalya.jpg",
        audio: "assets/Himalya Putra.mp3"
    }
];

// 2. Current Song

let currentSongIndex = 0;

// 3. Audio Object

const audio = new Audio();

// 4. HTML Elements

const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const songTitle = document.getElementById("song-title");
const artistName = document.getElementById("artist-name");
const albumCover = document.getElementById("album-cover");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");
const progress = document.getElementById("progress");
const playlist = document.getElementById("playlist");

// 5. Convert Seconds into Time

function formatTime(time) {
    if (isNaN(time) || !isFinite(time)) {
        return "0:00";
    }
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// 6. Load Song Function

function loadSong(index) {
    const song = songs[index];
    audio.src = song.audio;
    audio.load();
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumCover.src = song.image;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    progress.value = 0;
    displayPlaylist();
}

// 7. Get Song Duration

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

// 8. Play Song Function

async function playSong() {
    try {
        await audio.play();
        playBtn.textContent = "❚❚";
        playBtn.setAttribute("aria-label", "Pause");
    } catch (error) {
        console.log("Unable to play song:", error);
    }
}

// 9. Pause Song Function

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Play");

}
// 10. Play / Pause Button
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});
// 11. Next Song

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }
    loadSong(currentSongIndex);
    playSong();
}
// 12. Previous Song
function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(currentSongIndex);
    playSong();
}

// 13. Button Events

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// 14. Load First Song

loadSong(currentSongIndex);

// 15. Update Progress Bar

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const progressPercent =
            (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;
        currentTime.textContent = formatTime(audio.currentTime);
    }
});
// 16. Seek Song

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// 17. Volume Control

const volumeSlider = document.getElementById("volume");
volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;

});
// 18. Display Playlist

function displayPlaylist() {
    playlist.innerHTML = "";
    songs.forEach((song, index) => {
        const button = document.createElement("button");
        button.textContent = `${song.title} - ${song.artist}`;

        // Highlight currently selected song

        if (index === currentSongIndex) {
            button.classList.add("active");
        }

        // Play selected song

        button.addEventListener("click", () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            playSong();
        });
        playlist.appendChild(button);
    });
}
// 19. Autoplay Next Song

audio.addEventListener("ended", () => {
    nextSong();
});

// 20. Reset Play Button When Song Ends

audio.addEventListener("ended", () => {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Play");
});
// 21. Audio Error Handling

audio.addEventListener("error", () => {
    console.log("Song file could not be loaded.");

});
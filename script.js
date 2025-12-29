let level = 0;

/* المراحل */
const levels = [
    {
        left: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20woll.png",
        right: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20front%20in%20woll.png",
        correct: "left",
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/faried%20speek.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20woll.mp3"
    },
    {
        left: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20tree.png",
        right: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20In%20front%20tree.png",
        correct: "left",
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20tree.mp3"
    },
    {
        left: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20chir.png",
        right: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20front%20in%20chair.png",
        correct: "left",
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20chair.mp3"
    },
    {
        left: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/cat%20back%20flower.png",
        right: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/cat%20in%20front%20flower.png",
        correct: "left",
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/cat%20back%20flower.mp3"
    }
];

/* مرحلة التصفيق */
const reward = {
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/fareed%20clab.mp4",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/clab.mp3"
};

function startGame() {
    level = 0;
    showScreen("gameScreen");
    loadLevel();
}

function loadLevel() {
    if (level >= levels.length) {
        showReward();
        return;
    }

    const current = levels[level];
    const leftImage = document.getElementById("leftImage");
    const mainImage = document.getElementById("mainImage");
    const fariedVideo = document.getElementById("fariedVideo");
    const voiceAudio = document.getElementById("voiceAudio");

    leftImage.src = current.left;
    mainImage.src = current.right;

    fariedVideo.src = current.faried;
    fariedVideo.style.width = "20%";

    voiceAudio.src = current.voice;
    voiceAudio.play();
}

function selectAnswer(choiceRight) {
    const current = levels[level];
    const flash = document.getElementById("flash");

    const selected = choiceRight ? "right" : "left";

    if (selected === current.correct) {
        // صحيح
        playRewardClip(() => {
            level++;
            loadLevel();
        });
    } else {
        // خطأ: فلاش وأهتزاز بدون تكرار الصوت
        flash.style.display = "block";
        setTimeout(() => { flash.style.display = "none"; }, 500);
        shakeScreen();
    }
}

function shakeScreen() {
    const container = document.querySelector(".container");
    container.style.transition = "transform 0.1s";
    container.style.transform = "translateX(10px)";
    setTimeout(() => { container.style.transform = "translateX(-10px)"; }, 100);
    setTimeout(() => { container.style.transform = "translateX(0)"; }, 200);
}

function playRewardClip(callback) {
    const rewardVideo = document.getElementById("rewardVideo");
    const rewardAudio = document.getElementById("rewardAudio");

    rewardVideo.src = reward.video;
    rewardAudio.src = reward.audio;

    rewardVideo.play();
    rewardAudio.play();

    rewardAudio.onended = () => { 
        callback();
    };
}

function showReward() {
    showScreen("endScreen");
    const rewardVideo = document.getElementById("rewardVideo");
    const rewardAudio = document.getElementById("rewardAudio");
    rewardVideo.src = reward.video;
    rewardAudio.src = reward.audio;
    rewardVideo.play();
    
}

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function exitGame() {
    window.location.reload();
}

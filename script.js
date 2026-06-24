// copyright j schere, april of 2026. all code written by human hands with a human brain. 
// hell rains down on us one token at a time
function animateTitle() {
    let titleText = document.getElementById("main-title");
    let wingLeft = document.getElementById("wing-left");
    let wingRight = document.getElementById("wing-right");

    titleText.classList.add("transition-init");
    wingLeft.classList.add("transition-init"); 
    wingRight.classList.add("transition-init");
}

function fillEyes() {
    let eyeGrid = document.getElementById("eyes-grid");
    for (var i = 0; i < 6; i++) {
        for (var j = 0; j < 8; j++) {
            let eyeContainer = document.createElement("div")
            eyeContainer.id = `eye-${i}${j}`
            eyeContainer.classList.add("eye-container");
            eyeContainer.style.backgroundImage = "url(./data/eyeopen.gif)";
            eyeContainer.style.gridArea = `a${i}${j}`
            setTimeout(() => { eyeContainer.style.backgroundImage = "url(./data/eyefull.png)"; }, 1000)
            eyeGrid.appendChild(eyeContainer);
        }
    }
}

function blinkRandom() {
    setInterval(() => {
        let targetEye = document.getElementById(`eye-${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 8)}`);
        targetEye.style.backgroundImage = "url(./data/blink.gif)";
        setTimeout(() => {targetEye.style.backgroundImage = "url(./data/eyefull.png)"}, 2000)
    },
    Math.random() * 6000)
}

function reachArms() {
    let armLeft = document.createElement("div");
    let armRight = document.createElement("div");

    armLeft.classList.add("emerging");
    armRight.classList.add("emerging");

    // set the backgrounds to be 
    armLeft.style.backgroundImage = "url('./assets/crt-adam-pointer.png')";
    armRight.style.backgroundImage = "url('./assets/crt-adam-pointer.png')";

    armLeft.style.position = "fixed";
    armLeft.style.transform = "scaleX(-1)";
    armLeft.style.top = "50%";
    armLeft.style.transform = "translateY(-50%) scaleX(-1)";

    armRight.style.position = "fixed";
    armRight.style.top = "50%";
    armRight.style.transform = "translateY(-50%)";

    // Append to body
    document.body.appendChild(armLeft);
    document.body.appendChild(armRight);

    // Apply animations after a brief delay to ensure style is applied
    setTimeout(() => {
        armLeft.style.animation = "armInFromLeft 3s ease-out forwards";
        armRight.style.animation = "armInFromRight 3s ease-out forwards";
    }, 10);
}

document.body.onload = () => {
    // trigger the initial transition by appending a class to the relevant elements
    animateTitle();
    fillEyes();
    blinkRandom();
    var r = document.querySelector(":root");
    document.getElementById("scrolling-desc").addEventListener("animationiteration", () => {
        r.style.setProperty('--desc-offset', `${Math.floor(Math.random() * 40)}%`);
    });

    document.getElementById("continue-button").addEventListener("click", () => {
        window.location.assign(`${window.location.href}/about`);
    })

    setTimeout(reachArms, 2000);
}
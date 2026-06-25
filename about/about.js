 // copyright j. schere, april 2026. written with human hands and a sleep-deprived human brain.

function spawnEye(x, y, imageURL, linkURL, label) {
    const eyeSize = 72;
    const viewportPadding = 12;
    const clampedX = Math.max(viewportPadding, Math.min(x, window.innerWidth - eyeSize - viewportPadding));
    const eyeTopRaw = 100 + (Math.random() * Math.max(1, window.innerHeight - eyeSize - 140)) + y;
    const eyeTop = Math.max(viewportPadding, Math.min(eyeTopRaw, window.innerHeight - eyeSize - viewportPadding));

    let eyeContainer = document.createElement("div");
    eyeContainer.classList.add("eye-container");
    eyeContainer.style.backgroundImage = "url(../data/eyeopen.gif)";
    eyeContainer.style.position = "fixed";
    eyeContainer.style.left = `${clampedX}px`;
    eyeContainer.style.transform = `rotateZ(${Math.random() * 30 * (Math.random() > 0.5 ? -1 : 1)}deg)`
    eyeContainer.style.top = `${eyeTop}px`;
    document.body.appendChild(eyeContainer);
    setTimeout(() => { 
        eyeContainer.style.backgroundImage = `url(${imageURL})`; 
        imageURL == "./data/github.png" ? eyeContainer.style.backgroundColor = "white" : "black";
        eyeContainer.style.transform = '';
        let labelElement = document.createElement("a");
        labelElement.classList.add("labelElement");
        labelElement.style.position = "fixed";
        labelElement.style.transform = "translateX(-50%)";
        labelElement.style.whiteSpace = "nowrap";
        labelElement.style.color = "white";
        labelElement.style.textDecorationStyle = "dashed"
        labelElement.style.textUnderlineOffset = "15%";
        labelElement.innerHTML = label;
        if (linkURL != null) {
            labelElement.href = linkURL;
        } else {
            labelElement.style.textDecoration = "none";
        }
        document.body.appendChild(labelElement);

        const labelWidth = labelElement.offsetWidth;
        const minCenter = (labelWidth / 2) + viewportPadding;
        const maxCenter = window.innerWidth - (labelWidth / 2) - viewportPadding;
        const labelCenter = Math.max(minCenter, Math.min(clampedX + (eyeSize / 2), maxCenter));
        const labelTop = Math.min(
            eyeTop + eyeSize + 40,
            window.innerHeight - labelElement.offsetHeight - viewportPadding
        );

        labelElement.style.left = `${labelCenter}px`;
        labelElement.style.top = `${labelTop}px`;
    }, 1000);
}

function getLeftPos() {
    return Math.floor(Math.random() * (document.getElementById("main-container").getBoundingClientRect().left - 20));
}

function getRightPos() {
    const rightEdge = document.getElementById("main-container").getBoundingClientRect().right
    return rightEdge + 20 + Math.floor(Math.random() * (window.innerWidth - (rightEdge + 20)));
}
function loadResources() {
    console.log("Loading resources.");
    // do nothing if this button is disabled (forgot i'm using event listeners)
    if (document.getElementById("resources-button").disabled) { return; }
    // disable the other button for a sec to debounce and prevent unexpected spawning behavior
    document.getElementById("rewards-button").disabled = true;
    setTimeout(() => { document.getElementById("rewards-button").disabled = false}, 1000);
    document.querySelectorAll(".eye-container, .labelElement").forEach((element) => { element.remove(); });
    spawnEye(getLeftPos(), 50, "./data/rust.png", "https://os.phil-opp.com/", "Writing an OS in Rust");
    spawnEye(getRightPos(), 100, "./data/osdev.png", "https://wiki.osdev.org/Creating_an_Operating_System", "Creating an Operating System (in C)");
    spawnEye(getLeftPos(), 150, "./data/github.png", "https://github.com/scherepi/cursedOS", "CursedOS, guac and lou's example");
}

function loadRewards() {
    if (document.getElementById("resources-button").disabled) { return; }
    console.log("Loading rewards.");
    document.getElementById("resources-button").disabled = true;
    setTimeout(() => { document.getElementById("resources-button").disabled = false}, 1000);
    document.querySelectorAll(".eye-container, .labelElement").forEach((element) => { element.remove(); });
    let rewardParagraph = document.createElement("p");
    rewardParagraph.id = "rewardParagraph"
    rewardParagraph.style.position = "fixed";
    rewardParagraph.style.right = "15%";
    rewardParagraph.style.bottom = "10%";
    rewardParagraph.innerHTML = `use <a href="https://hackatime.hackclub.com">hackatime</a> to track your time!<br>9 hours for a Pi, 24 for a ZimaBoard!`;
    document.body.appendChild(rewardParagraph);
    spawnEye(getLeftPos(), 50, "./data/rpi.jpg", "https://www.raspberrypi.com/products/raspberry-pi-5/", "A Raspberry Pi 5!");
    spawnEye(getRightPos(), 100, "./data/cmodule.png", "https://www.raspberrypi.com/products/raspberry-pi-5/", "A Pi 5 Compute Module!");
    spawnEye(getLeftPos(), 150, "./data/zboard.png", "https://shop.zimaspace.com/collections/all-products/products/zimaboard-232-single-board-computer-server-firewall-kit", "A ZimaBoard or LattePanda!");
}

document.body.onload = () => {
    let currentDisplay = "";
    document.getElementById("resources-button").addEventListener("mousedown", () => {
        if (currentDisplay == "resources") { return; }
        currentDisplay = "resources";
        document.querySelectorAll("#rewardParagraph").forEach((element) => { element.remove(); })
        loadResources();
    });
    document.getElementById("rewards-button").addEventListener("mousedown", () => {
        if (currentDisplay == "rewards") { return; }
        currentDisplay = "rewards";
        loadRewards();
    })

    // Move the Fillout wrapper into the submit button and overlay it so
    // real user clicks land on the Fillout element (isTrusted = true).
    const submitBtn = document.getElementById("submit-button");
    const filloutElement = document.getElementById("fillout-submit");
    if (submitBtn && filloutElement) {
        // ensure the button becomes a positioned container and uses a layout
        submitBtn.style.position = "relative";
        submitBtn.style.display = "inline-flex";
        submitBtn.style.alignItems = "center";
        submitBtn.style.justifyContent = "center";
        submitBtn.style.overflow = "hidden";

        // Ensure the wrapper is positioned to fully cover the button
        filloutElement.style.position = "absolute";
        filloutElement.style.inset = "0";
        filloutElement.style.boxSizing = "border-box";
        filloutElement.style.width = "100%";
        filloutElement.style.height = "100%";
        filloutElement.style.zIndex = "9999";
        filloutElement.style.opacity = "0";
        filloutElement.style.pointerEvents = "auto";
        filloutElement.style.transform = "translateZ(0)";

        // Move the element into the button so user clicks actually hit it
        submitBtn.appendChild(filloutElement);
    }

    // Keep a fallback handler in case the embed needs explicit triggering
    submitBtn.addEventListener("mousedown", (e) => {
        console.log("Submit button pressed (fallback trigger)");
        currentDisplay = "submit";
        const fo = document.getElementById("fillout-submit");
        if (fo) {
            try { fo.click(); } catch (err) {}
            try { fo.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window })); } catch (err) {}
        }
    });
};
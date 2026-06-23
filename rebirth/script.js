// written june 23 2026 by j. schere
// having conversations with your car alarm

let displayLoadingScreen = () => {
    // run the loading screen animation
    // ignite the screen first (enlarge main-container)
    let mainContainer = document.getElementById("main-container");
    mainContainer.classList.add("ignite");
}

let main = () => {
    // wait half a second before startup
    setTimeout(displayLoadingScreen, 500);
}

document.onload = main();
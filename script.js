let mode = "focus"; // Default mode
const modeButtons = document.querySelectorAll(".mode");
const timeDisplay = document.getElementById("timer");
const statusDisplay = document.getElementById("status");
const timers = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 }; // Time in seconds
let remainingTime = timers[mode]; // Initialize remaining time based on default mode
let timerInterval = null; // Variable to hold the timer interval
let isRunning = false; // Flag to track if the timer is running
const startButton = document.getElementById("startPause"); // Get start button element
const resetButton = document.getElementById("reset"); // Get reset button element
const timeCircle = document.querySelector(".time-circle"); // Get time circle element

modeButtons.forEach((button) => {
  // Add click event listener to each button
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    modeButtons.forEach((btn) => {
      btn.classList.remove("active");
    });
    // Add active class to the clicked button
    button.classList.add("active");

    mode = button.getAttribute("data-mode"); // Update mode based on clicked button

    // Update timer display based on selected mode
    if (mode === "focus") {
      statusDisplay.textContent = "Foco";
    } else if (mode === "short") {
      statusDisplay.textContent = "Pausa ";
    } else if (mode === "long") {
      statusDisplay.textContent = "Descanço ";
    } // You can add timer functionality here based on the selected mode

    remainingTime = timers[mode]; // Reset remaining time based on selected mode
    timeDisplay.textContent = renderTime(remainingTime); // Update display

    clearInterval(timerInterval); // Clear any existing timer interval
    isRunning = false; // Reset running flag
    startButton.innerHTML = '<i class="fa-solid fa-play"></i>'; // Update button to show play icon

    timeCircle.classList.remove("focus-mode", "short-mode", "long-mode");

    if (mode === "focus") {
      timeCircle.classList.add("focus-mode");
    } else if (mode === "short") {
      timeCircle.classList.add("short-mode");
    } else {
      timeCircle.classList.add("long-mode");
    }
  });
});

function renderTime(seconds) {
  // Convert seconds to MM:SS format
  const minutes = Math.floor(seconds / 60); // Calculate minutes
  const secs = seconds % 60; // Calculate remaining seconds
  return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`; // Format time as MM:SS
}

startButton.addEventListener("click", () => {
  if (!isRunning) {
    // If timer is not running, start it
    isRunning = true; // Set running flag to true
    startButton.innerHTML = '<i class="fa-solid fa-pause"></i>'; // Update button to show pause icon

    timerInterval = setInterval(() => {
      // Start interval to count down every second
      if (remainingTime > 0) {
        // If there is still time remaining
        remainingTime--; // Decrease remaining time by 1 second
        timeDisplay.textContent = renderTime(remainingTime); // Update timer display
      } else {
        // If time has run out
        clearInterval(timerInterval); // Clear the interval to stop the timer
        isRunning = false;
        startButton.innerHTML = '<i class="fa-solid fa-play"></i>';
      }
    }, 1000); // Set interval to 1 second
  } else {
    // If timer is already running, stop it
    clearInterval(timerInterval); // Clear the interval to stop the timer
    isRunning = false; // Set running flag to false
    startButton.innerHTML = '<i class="fa-solid fa-play"></i>'; // Update button text to "Start"
  }
});

resetButton.addEventListener("click", () => {
  clearInterval(timerInterval); // Clear the interval to stop the timer
  isRunning = false; // Set running flag to false
  remainingTime = timers[mode]; // Reset remaining time based on current mode
  timeDisplay.textContent = renderTime(remainingTime);
  startButton.innerHTML = '<i class="fa-solid fa-play"></i>'; // Update button text to "Start"
});

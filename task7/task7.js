// Select DOM Elements
const chatWindow = document.getElementById("chatWindow");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

// Sample Bot Responses
const botReplies = [
  "Ayooo, that's wilddd!!",
  "Bruhh, pepepepupupupu processing that info.",
  "I'm just a simulation, but I agree.",
  "Bruh, tell me clearly?",
  "Nahhh, I haven't thought about it that way before.",
  "Data received. Processing... beep boop.",
  "That makes sense.",
  "Wow, really?",
];

// Get Current Time
function getCurrentTime() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;
  minutes = minutes < 10 ? "0" + minutes : minutes;

  return `${hours}:${minutes} ${ampm}`;
}

// Add message to the chat window
function appendMessage(text, sender) {
  // Create the main message area
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);

  // Create the message bubble
  const bubbleDiv = document.createElement("div");
  bubbleDiv.classList.add("bubble");
  bubbleDiv.textContent = text;

  // timestamp
  const timeDiv = document.createElement("div");
  timeDiv.classList.add("timestamp");
  timeDiv.textContent = getCurrentTime();

  // putting the elements together
  messageDiv.appendChild(bubbleDiv);
  messageDiv.appendChild(timeDiv);
  chatWindow.appendChild(messageDiv);

  // Automatically scroll to the bottom of the chat window
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Handle User Sending a Message
function handleSend() {
  const messageText = chatInput.value.trim();

  // No Empty Messages allowed
  if (messageText === "") return;

  // Add the User's message
  appendMessage(messageText, "user");

  // Empty the input field
  chatInput.value = "";

  // Add a random delay (1 to 2.5 seconds) before the response
  const delay = Math.floor(Math.random() * 1500) + 1000;

  setTimeout(() => {
    // Pick a random reply from our sample responses
    const randomReply =
      botReplies[Math.floor(Math.random() * botReplies.length)];
    appendMessage(randomReply, "bot");
  }, delay);
}

// Event Listeners
sendBtn.addEventListener("click", handleSend);

// Allow pressing "Enter" to send
chatInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    handleSend();
  }
});

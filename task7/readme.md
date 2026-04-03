# Task 7 - Real-time Chat Simulation

## Features :

- **Instant Messaging**: Messages appear in the chat window immediately after clicking send or pressing Enter.
- **Simulated Bot**: Automatically triggers a reply from "SimBot" using a randomized delay to mimic a real person typing.
- **Dynamic Timestamps**: Every message is stamped with the exact current time (e.g., "10:30 AM").
- **Auto-Scroll**: The chat window automatically scrolls to the bottom whenever a new message arrives, keeping the latest text in view.
- **Visual Distinction**: Uses different colors and alignments to separate your messages (green, right) from the bot's messages (white, left).

## Components :

### 1. HTML

- **Chat Container**: A fixed-size box that acts as the "phone screen" for the app.
- **Message Window**: A scrollable `<div>` where the conversation history is stored.
- **Input Area**: A text field for typing and a dedicated "Send" button.
- **Header**: Displays the bot's name and its "Online" status.

### 2. CSS

- **Flexbox Layout**: Used heavily to align user bubbles to the right and bot bubbles to the left.
- **Message Bubbles**: Rounded corners and specific padding to make the text look like modern messaging apps (WhatsApp/iMessage).
- **Scrollbar Styling**: Custom CSS to make the scrollbar thinner and more modern.
- **Responsive Height**: The chat window grows to fill the container while keeping the input bar pinned to the bottom.

### 3. JavaScript

- **Timeout Function**: Uses `setTimeout` with a random calculation to create a realistic "thinking" delay for the bot.
- **DOM Creation**: Uses `document.createElement` to build the message bubbles and timestamps from scratch for every new text.
- **Scroll Logic**: Uses `scrollTop` and `scrollHeight` properties to force the window to show the newest message.
- **Date Object**: Utilizes the built-in `new Date()` to format and display hours and minutes.

## Output

![output1](t7o1.png)
![output2](t7o2.png)

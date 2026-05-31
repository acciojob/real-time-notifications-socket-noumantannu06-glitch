const statusDiv = document.getElementById("status");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const disconnectButton = document.getElementById("disconnect-button");
const notificationsDiv = document.getElementById("notifications");
const wsUrl = "wss://socketsbay.com/wss/v2/1/demo/";
let socket;
let reconnectTimeout = null;

const displayNotification = (message) => {
  const p = document.createElement("p");
  p.textContent = message;
  notificationsDiv.appendChild(p);
};

const connectWebSocket = () => {
  socket = new WebSocket(wsUrl);

  socket.addEventListener("open", () => {
    statusDiv.textContent = "Connected";
    sendButton.disabled = false;
    messageInput.disabled = false;
    disconnectButton.disabled = false;
    displayNotification("Connected to server");
  });

  socket.addEventListener("message", (event) => {
    displayNotification(event.data);
  });

  socket.addEventListener("close", () => {
    statusDiv.textContent = "Disconnected";
    sendButton.disabled = true;
    messageInput.disabled = true;
    disconnectButton.disabled = true;
    displayNotification("Disconnected from server");

    if (reconnectTimeout) clearTimeout(reconnectTimeout);
    reconnectTimeout = setTimeout(() => {
      connectWebSocket();
    }, 10000);
  });

  socket.addEventListener("error", () => {
    statusDiv.textContent = "Disconnected";
    sendButton.disabled = true;
    messageInput.disabled = true;
    disconnectButton.disabled = true;
  });
};

sendButton.addEventListener("click", () => {
  const message = messageInput.value.trim();
  if (!socket || socket.readyState !== WebSocket.OPEN || !message) return;

  socket.send(message);
  displayNotification(`Sent: ${message}`);
  messageInput.value = "";
});

disconnectButton.addEventListener("click", () => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.close();
  }
});

connectWebSocket();
async function sendMessage() {

    let input = document.getElementById("user-input");

    let message = input.value;

    if (message.trim() === "") return;

    let chatBox = document.getElementById("chat-box");

    // Show user message
    chatBox.innerHTML += `
        <div class="user">
            <b>You:</b> ${message}
        </div>
    `;

    // Send message to Flask backend
    let response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    let data = await response.json();

    // Show AI response
    chatBox.innerHTML += `
        <div class="bot">
            <b>AI:</b> ${data.response}
        </div>
    `;

    // Clear input
    input.value = "";

    // Auto scroll
    chatBox.scrollTop = chatBox.scrollHeight;
}
(function () {
  const container = document.getElementById("nasa-widget");
  if (!container) return;

  container.innerHTML = `
    <div style="
      max-width: 700px;
      margin: auto;
      padding: 24px;
      border-radius: 20px;
      background: linear-gradient(145deg, #0b0f19, #1a1d29);
      box-shadow: 0 0 20px rgba(255, 100, 0, 0.5);
      font-family: 'Inter', sans-serif;
      color: white;
    ">
      <h2 style="
        text-align:center;
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 16px;
        color: #ff6600;
      ">
        🔭 Ask Celestial AI
      </h2>

      <input id="nasa-input"
        type="text"
        placeholder="Type your research question..."
        style="
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: 1px solid #ff6600;
          background: #0b0f19;
          color: white;
          font-size: 16px;
        "
      />

      <button id="nasa-btn"
        style="
          margin-top: 16px;
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          background: linear-gradient(90deg, #ff6600, #ff3300);
          color: white;
          font-size: 16px;
          font-weight: bold;
          border: none;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(255, 100, 0, 0.7);
        "
      >
        🚀 Submit
      </button>

      <div id="nasa-answer"
        style="
          margin-top: 20px;
          padding: 16px;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          font-size: 16px;
          min-height: 60px;
          color: #e2e8f0;
        "
      >
        Your answer will appear here...
      </div>
    </div>
  `;

  // 🚀 Submit logic
  async function askNASA() {
    const question = document.getElementById("nasa-input").value;
    const answerBox = document.getElementById("nasa-answer");
    answerBox.innerText = "✨ Thinking...";

    try {
      const res = await fetch("https://your-api-url.com/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      answerBox.innerText = data.answer || "No answer found.";
    } catch (e) {
      answerBox.innerText = "⚠️ Error connecting to API.";
    }
  }

  document.getElementById("nasa-btn").addEventListener("click", askNASA);
})();

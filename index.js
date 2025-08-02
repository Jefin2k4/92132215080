const axios = require("axios");

let tokenCache = "";

function initializeLoggerToken(token) {
  tokenCache = token;
}

async function sendLog(stack, level, moduleName, details) {
  if (!tokenCache) {
    console.warn("[Logger] Missing authentication token");
    return;
  }

  try {
    const payload = {
      stack,
      level,
      package: moduleName,
      message: details
    };
    const headers = {
      "Authorization": `Bearer ${tokenCache}`,
      "Content-Type": "application/json"
    };
    const { data } = await axios.post(
      "http://20.244.56.144/evaluation-service/logs",
      payload,
      { headers }
    );
    console.info("[Logger] Sent:", data?.message || "No response message");
  } catch (err) {
    console.error("[Logger] Failed:", err?.response?.data || err.message);
  }
}

module.exports = {
  sendLog,
  initializeLoggerToken
};

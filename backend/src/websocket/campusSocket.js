/**
 * EduSphere AI - Real-Time WebSocket Infrastructure
 * Handles live proctoring alerts, group chat, IoT sensor streams, and broadcast notifications.
 */

const { WebSocketServer } = require("ws");

function setupWebSocketServer(server) {
  const wss = new WebSocketServer({ server, path: "/ws" });

  console.log("[WebSocket] EduSphere Real-Time Gateway initialized on path /ws");

  wss.on("connection", (ws) => {
    console.log("[WebSocket] Client connected");

    // Send welcome handshake
    ws.send(JSON.stringify({
      type: "SYSTEM_CONNECT",
      data: { message: "Connected to EduSphere Real-Time Infrastructure" }
    }));

    // Periodically push IoT Sensor Telemetry
    const iotInterval = setInterval(() => {
      if (ws.readyState === ws.OPEN) {
        ws.send(JSON.stringify({
          type: "IOT_TELEMETRY_UPDATE",
          data: {
            sensorId: "iot_1",
            room: "Smart Classroom 4B",
            temp: +(21.0 + Math.random() * 1.5).toFixed(1),
            occupancy: Math.floor(30 + Math.random() * 8),
            energyKw: +(4.2 + Math.random() * 0.8).toFixed(2),
            timestamp: new Date().toLocaleTimeString()
          }
        }));
      }
    }, 5000);

    ws.on("message", (message) => {
      try {
        const parsed = JSON.parse(message.toString());
        console.log("[WebSocket] Received message type:", parsed.type);

        if (parsed.type === "CHAT_MESSAGE") {
          // Broadcast chat to all connected clients
          wss.clients.forEach((client) => {
            if (client.readyState === client.OPEN) {
              client.send(JSON.stringify({
                type: "NEW_CHAT_MESSAGE",
                data: {
                  id: "msg_" + Date.now(),
                  sender: parsed.data.sender || "Alex Morgan",
                  role: parsed.data.role || "student",
                  text: parsed.data.text,
                  timestamp: new Date().toLocaleTimeString()
                }
              }));
            }
          });
        }

        if (parsed.type === "PROCTORING_FLAG") {
          // Alert proctor dashboard
          wss.clients.forEach((client) => {
            if (client.readyState === client.OPEN) {
              client.send(JSON.stringify({
                type: "PROCTORING_ALERT",
                data: parsed.data
              }));
            }
          });
        }

      } catch (err) {
        console.error("[WebSocket] Error parsing message:", err);
      }
    });

    ws.on("close", () => {
      clearInterval(iotInterval);
      console.log("[WebSocket] Client disconnected");
    });
  });

  return wss;
}

module.exports = { setupWebSocketServer };

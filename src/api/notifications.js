import axios from "axios";

const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhMjAyM2NzZTk1OTlAaW1zZWMuYWMuaW4iLCJleHAiOjE3ODA5MDU4MjksImlhdCI6MTc4MDkwNDkyOSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImJlNzYwZTY2LWEwMDctNGZlOC05NmUwLTgxMjk2NjFjOTIzMCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InBpeXVzaCBwcmFqYXBhdGkiLCJzdWIiOiIzYmQwYzU0OS02MDZkLTQ5NGMtOTY1Yi1hNzdlMTkyYzFiMTMifSwiZW1haWwiOiJhMjAyM2NzZTk1OTlAaW1zZWMuYWMuaW4iLCJuYW1lIjoicGl5dXNoIHByYWphcGF0aSIsInJvbGxObyI6ImEyMDIzY3NlOTU5OSIsImFjY2Vzc0NvZGUiOiJueVhRTXUiLCJjbGllbnRJRCI6IjNiZDBjNTQ5LTYwNmQtNDk0Yy05NjViLWE3N2UxOTJjMWIxMyIsImNsaWVudFNlY3JldCI6IllCV2N2RXJUZHlweVlqUlMifQ.yHIeykffWkEUUZXzEk1mP3mlbhE838HYxLTp8qfUsDg";

export const fetchNotifications = async (page = 1, limit = 10, type = "") => {
  const params = { page, limit };
  if (type) params.notification_type = type;

  const res = await axios.get(BASE_URL, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    params
  });
  
  // Log first notification to see exact field names
  if (res.data.notifications && res.data.notifications.length > 0) {
    console.log("First notification fields:", res.data.notifications[0]);
  }
  
  return res.data;
};
import { useState, useEffect } from "react";
import {
  Container, Typography, Box, TextField,
  ToggleButtonGroup, ToggleButton, CircularProgress
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../api/notifications";

export default function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [limit, setLimit] = useState(5);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [viewed] = useState(() => {
    return JSON.parse(localStorage.getItem("viewedNotifications") || "[]");
  });

  useEffect(() => {
    setLoading(true);
    fetchNotifications(1, limit, type)
      .then(data => setNotifications(data.notifications || []))
      .finally(() => setLoading(false));
  }, [limit, type]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Priority Notifications
      </Typography>

      <Box display="flex" gap={3} mb={3} alignItems="center">
        <TextField
          label="Show top N"
          type="number"
          size="small"
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          inputProps={{ min: 1, max: 50 }}
          sx={{ width: 120 }}
        />
        <ToggleButtonGroup
          value={type}
          exclusive
          onChange={(e, val) => setType(val || "")}
        >
          <ToggleButton value="">All</ToggleButton>
          <ToggleButton value="Event">Event</ToggleButton>
          <ToggleButton value="Result">Result</ToggleButton>
          <ToggleButton value="Placement">Placement</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center"><CircularProgress /></Box>
      ) : (
        notifications.map(n => (
          <NotificationCard key={n.id} notification={n} viewed={viewed.includes(n.id)} />
        ))
      )}
    </Container>
  );
}
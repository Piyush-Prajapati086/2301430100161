import { useState, useEffect } from "react";
import {
  Container, Typography, Box, Pagination,
  ToggleButtonGroup, ToggleButton, CircularProgress
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../api/notifications";

export default function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [type, setType] = useState("");
  const [viewed, setViewed] = useState(() => {
    return JSON.parse(localStorage.getItem("viewedNotifications") || "[]");
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchNotifications(page, 10, type)
      .then(data => {
        setNotifications(data.notifications || []);
        setTotalPages(data.totalPages || 1);
      })
      .finally(() => setLoading(false));
  }, [page, type]);

  const markViewed = (id) => {
    if (!viewed.includes(id)) {
      const updated = [...viewed, id];
      setViewed(updated);
      localStorage.setItem("viewedNotifications", JSON.stringify(updated));
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        All Notifications
      </Typography>

      <ToggleButtonGroup
        value={type}
        exclusive
        onChange={(e, val) => { setType(val || ""); setPage(1); }}
        sx={{ mb: 3 }}
      >
        <ToggleButton value="">All</ToggleButton>
        <ToggleButton value="Event">Event</ToggleButton>
        <ToggleButton value="Result">Result</ToggleButton>
        <ToggleButton value="Placement">Placement</ToggleButton>
      </ToggleButtonGroup>

      {loading ? (
        <Box display="flex" justifyContent="center"><CircularProgress /></Box>
      ) : (
        notifications.map(n => (
  <Box key={n._id || n.id} onClick={() => markViewed(n._id || n.id)}>
            <NotificationCard notification={n} viewed={viewed.includes(n.id)} />
          </Box>
        ))
      )}

      <Box display="flex" justifyContent="center" mt={3}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, val) => setPage(val)}
          color="primary"
        />
      </Box>
    </Container>
  );
}
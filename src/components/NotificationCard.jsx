import { Card, CardContent, Typography, Chip, Box } from "@mui/material";

export default function NotificationCard({ notification, viewed }) {
  return (
    <Card sx={{
      mb: 2,
      border: viewed ? "1px solid #ccc" : "2px solid #1976d2",
      backgroundColor: viewed ? "#f9f9f9" : "#e3f2fd"
    }}>
      <CardContent>
        <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6">
            {notification.title || notification.notification_type}
          </Typography>
          <Chip
            label={notification.notification_type}
            color={
              notification.notification_type === "Event" ? "primary" :
              notification.notification_type === "Result" ? "success" : "warning"
            }
            size="small"
          />
        </Box>
        <Typography variant="body2" color="text.secondary" mt={1}>
          {notification.message || notification.description}
        </Typography>
        {!viewed && (
          <Chip label="New" color="error" size="small" sx={{ mt: 1 }} />
        )}
      </CardContent>
    </Card>
  );
}
import { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import AllNotifications from "./pages/AllNotifications";
import PriorityNotifications from "./pages/PriorityNotifications";

export default function App() {
  const [page, setPage] = useState("all");

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Notifications
          </Typography>
          <Button color="inherit" onClick={() => setPage("all")}>All</Button>
          <Button color="inherit" onClick={() => setPage("priority")}>Priority</Button>
        </Toolbar>
      </AppBar>

      {page === "all" ? <AllNotifications /> : <PriorityNotifications />}
    </Box>
  );
}
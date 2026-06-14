import React, { useState, useEffect } from "react";
import { Drawer, TextField, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const TournamentDrawer = ({ open, onClose, onAdd, onUpdate, editTournament }) => {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    if (editTournament) {
      setName(editTournament.name);
      setLocation(editTournament.location);
      setStartDate(editTournament.startDate);
      setEndDate(editTournament.endDate);
    } else {
      setName("");
      setLocation("");
      setStartDate("");
      setEndDate("");
    }
  }, [editTournament]);

  const handleSubmit = () => {
    if (!name || !location || !startDate || !endDate) return;

    const tournament = {
      id: editTournament ? editTournament.id : Date.now(),
      name,
      location,
      startDate,
      endDate,
    };

    if (editTournament) {
      onUpdate(tournament);
    } else {
      onAdd(tournament);
    }

    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div style={{ padding: 20, width: 350 }}>
        <IconButton onClick={onClose} style={{ float: "right" }}>
          <CloseIcon />
        </IconButton>

        <h2>{editTournament ? "Edit Tournament" : "Add Tournament"}</h2>

        <TextField
          label="Tournament Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          label="Location"
          fullWidth
          margin="normal"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <TextField
          label="Start Date"
          fullWidth
          margin="normal"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <TextField
          label="End Date"
          fullWidth
          margin="normal"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          style={{ marginTop: 20 }}
        >
          {editTournament ? "Update Tournament" : "Add Tournament"}
        </Button>
      </div>
    </Drawer>
  );
};

export default TournamentDrawer;

import React, { useEffect, useState } from "react";
import { Drawer, TextField, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "../styles/PlayerDrawer.css";

const MatchDrawer = ({ open, onClose, onAdd, onUpdate, editMatch }) => {
  const [team1, setTeam1] = useState("");
  const [team2, setTeam2] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    if (editMatch) {
      setTeam1(editMatch.team1);
      setTeam2(editMatch.team2);
      setDate(editMatch.date);
      setVenue(editMatch.venue);
      setResult(editMatch.result);
    } else {
      setTeam1("");
      setTeam2("");
      setDate("");
      setVenue("");
      setResult("");
    }
  }, [editMatch]);

  const handleSubmit = () => {
    if (!team1 || !team2 || !date || !venue) return;

    const match = {
      id: editMatch ? editMatch.id : Date.now(),
      team1,
      team2,
      date,
      venue,
      result,
    };

    editMatch ? onUpdate(match) : onAdd(match);
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div className="drawer">
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>

        <h2>{editMatch ? "Edit Match" : "Add Match"}</h2>

        <TextField label="Team 1" fullWidth margin="normal" value={team1} onChange={(e) => setTeam1(e.target.value)} />
        <TextField label="Team 2" fullWidth margin="normal" value={team2} onChange={(e) => setTeam2(e.target.value)} />
        <TextField label="Date" type="date" fullWidth margin="normal" value={date} onChange={(e) => setDate(e.target.value)} InputLabelProps={{ shrink: true }} />
        <TextField label="Venue" fullWidth margin="normal" value={venue} onChange={(e) => setVenue(e.target.value)} />
        <TextField label="Result" fullWidth margin="normal" value={result} onChange={(e) => setResult(e.target.value)} />

        <Button variant="contained" fullWidth onClick={handleSubmit}>
          {editMatch ? "Update Match" : "Add Match"}
        </Button>
      </div>
    </Drawer>
  );
};

export default MatchDrawer;

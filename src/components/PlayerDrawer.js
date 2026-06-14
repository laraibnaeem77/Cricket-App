import React, { useState, useEffect } from "react";
import { Drawer, TextField, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const PlayerDrawer = ({ open, onClose, onAdd, onUpdate, editPlayer }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [image, setImage] = useState("");
  const [runs, setRuns] = useState("");
  const [balls, setBalls] = useState("");
  const [fours, setFours] = useState("");
  const [sixes, setSixes] = useState("");
  const [sr, setSr] = useState("");

  useEffect(() => {
    if (editPlayer) {
      setName(editPlayer.name);
      setRole(editPlayer.role);
      setImage(editPlayer.image);
      setRuns(editPlayer.runs || "");
      setBalls(editPlayer.balls || "");
      setFours(editPlayer.fours || "");
      setSixes(editPlayer.sixes || "");
      setSr(editPlayer.sr || "");
    } else {
      setName("");
      setRole("");
      setImage("");
      setRuns("");
      setBalls("");
      setFours("");
      setSixes("");
      setSr("");
    }
  }, [editPlayer]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!name || !role) return;

    const player = {
      id: editPlayer ? editPlayer.id : Date.now(),
      name,
      role,
      image,
      runs: Number(runs) || 0,
      balls: Number(balls) || 0,
      fours: Number(fours) || 0,
      sixes: Number(sixes) || 0,
      sr: Number(sr) || 0,
    };

    if (editPlayer) {
      onUpdate(player);
    } else {
      onAdd(player);
    }
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div style={{ padding: 20, width: 350 }}>
        <IconButton onClick={onClose} style={{ float: "right" }}>
          <CloseIcon />
        </IconButton>

        <h2>{editPlayer ? "Edit Player" : "Add Player"}</h2>

        <TextField
          label="Player Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          label="Role"
          fullWidth
          margin="normal"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <TextField
          label="Runs"
          fullWidth
          margin="normal"
          type="number"
          value={runs}
          onChange={(e) => setRuns(e.target.value)}
        />

        <TextField
          label="Balls"
          fullWidth
          margin="normal"
          type="number"
          value={balls}
          onChange={(e) => setBalls(e.target.value)}
        />

        <TextField
          label="4s"
          fullWidth
          margin="normal"
          type="number"
          value={fours}
          onChange={(e) => setFours(e.target.value)}
        />

        <TextField
          label="6s"
          fullWidth
          margin="normal"
          type="number"
          value={sixes}
          onChange={(e) => setSixes(e.target.value)}
        />

        <TextField
          label="SR"
          fullWidth
          margin="normal"
          type="number"
          value={sr}
          onChange={(e) => setSr(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          style={{ marginTop: 20, marginBottom: 20 }}
        />

        {image && (
          <img
            src={image}
            alt="preview"
            style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 10 }}
          />
        )}

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          style={{ marginTop: 20 }}
        >
          {editPlayer ? "Update Player" : "Add Player"}
        </Button>
      </div>
    </Drawer>
  );
};

export default PlayerDrawer;

import React, { useState, useEffect } from "react";
import { Drawer, TextField, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const TeamDrawer = ({ open, onClose, onAdd, onUpdate, editTeam }) => {
  const [name, setName] = useState("");
  const [coach, setCoach] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (editTeam) {
      setName(editTeam.name);
      setCoach(editTeam.coach);
      setImage(editTeam.image || "");
    } else {
      setName("");
      setCoach("");
      setImage("");
    }
  }, [editTeam]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!name || !coach) return;

    const team = {
      id: editTeam ? editTeam.id : Date.now(),
      name,
      coach,
      image,
    };

    if (editTeam) {
      onUpdate(team);
    } else {
      onAdd(team);
    }

    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div style={{ padding: 20, width: 350 }}>
        <IconButton onClick={onClose} style={{ float: "right" }}>
          <CloseIcon />
        </IconButton>

        <h2>{editTeam ? "Edit Team" : "Add Team"}</h2>
          
        <TextField
          label="Team Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          label="Coach Name"
          fullWidth
          margin="normal"
          value={coach}
          onChange={(e) => setCoach(e.target.value)}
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
          {editTeam ? "Update Team" : "Add Team"}
        </Button>
      </div>
    </Drawer>
  );
};

export default TeamDrawer;

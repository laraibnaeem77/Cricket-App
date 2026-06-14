import React from "react";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import "../styles/PlayerCard.css";

const PlayerCard = ({ player, onDelete, onEdit }) => {
  return (
    <div className="player-card">
      <img
        src={player.image || "https://via.placeholder.com/150"}
        alt={player.name}
      />

      <h3>{player.name}</h3>
      <p>{player.role}</p>

      <div className="actions">
        <IconButton color="primary" onClick={() => onEdit(player)}>
          <EditIcon />
        </IconButton>

        <IconButton color="error" onClick={() => onDelete(player.id)}>
          <DeleteIcon />
        </IconButton>
      </div>
    </div>
  );
};

export default PlayerCard;

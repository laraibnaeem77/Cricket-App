import React, { useState } from "react";
import playersData from "../data/playersData";
import PlayerDrawer from "../components/PlayerDrawer";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import "../styles/Players.css";

const Players = () => {
  const [players, setPlayers] = useState(playersData);
  const [open, setOpen] = useState(false);
  const [editPlayer, setEditPlayer] = useState(null);

  const handleAdd = (player) => {
    setPlayers([...players, player]);
  };

  const handleDelete = (id) => {
    setPlayers(players.filter((p) => p.id !== id));
  };

  const handleEdit = (player) => {
    setEditPlayer(player);
    setOpen(true);
  };

  const handleUpdate = (updatedPlayer) => {
    setPlayers(players.map((p) => (p.id === updatedPlayer.id ? updatedPlayer : p)));
  };

  return (
    <div className="players-page">
      <div className="players-container">
        <div className="players-header">
          <h2>Players Score Card</h2>
          <IconButton color="primary" onClick={() => { setEditPlayer(null); setOpen(true); }}>
            <AddIcon />
          </IconButton>
        </div>

        <table className="players-table">
          <thead>
            <tr>
              <th>Players</th>
              <th>R</th>
              <th>B</th>
              <th>4s</th>
              <th>6s</th>
              <th>SR</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player) => (
              <tr key={player.id}>
                <td className="player-info">
                  <img
                    src={player.image || "https://via.placeholder.com/40"}
                    alt={player.name}
                    className="player-photo"
                  />
                  <div>
                    <div className="player-name">{player.name}</div>
                    <div className="player-sub">{player.role}</div>
                  </div>
                </td>
                <td>{player.runs || 0}</td>
                <td>{player.balls || 0}</td>
                <td>{player.fours || 0}</td>
                <td>{player.sixes || 0}</td>
                <td>{player.sr || 0}</td>
                <td className="actions-cell">
                  <IconButton color="primary" onClick={() => handleEdit(player)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(player.id)}>
                    <DeleteIcon />
                  </IconButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PlayerDrawer
        open={open}
        onClose={() => setOpen(false)}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editPlayer={editPlayer}
      />
    </div>
  );
};

export default Players;

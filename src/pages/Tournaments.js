import React, { useState } from "react";
import tournamentsData from "../data/tournamentData";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import TournamentDrawer from "../components/TournamentDrawer";
import "../styles/Tournaments.css";

const Tournaments = () => {
  const [tournaments, setTournaments] = useState(tournamentsData);
  const [open, setOpen] = useState(false);
  const [editTournament, setEditTournament] = useState(null);

  const handleAdd = (tournament) => {
    setTournaments([...tournaments, tournament]);
  };

  const handleDelete = (id) => {
    setTournaments(tournaments.filter((t) => t.id !== id));
  };

  const handleEdit = (tournament) => {
    setEditTournament(tournament);
    setOpen(true);
  };

  const handleUpdate = (updatedTournament) => {
    setTournaments(tournaments.map((t) => (t.id === updatedTournament.id ? updatedTournament : t)));
  };

  return (
    <div className="tournaments-page">
      <div className="tournaments-container">
        <div className="tournaments-header">
          <h2>Tournaments🏆</h2>
          <IconButton color="primary" onClick={() => { setEditTournament(null); setOpen(true); }}>
            <AddIcon />
          </IconButton>
        </div>

        <table className="tournaments-table">
          <thead>
            <tr>
              <th>Tournament</th>
              <th>Start Date </th>
              <th>End Date</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tournaments.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>{t.startDate}</td>
                <td>{t.endDate}</td>
                <td>{t.location}</td>
                <td className="actions-cell">
                  <IconButton color="primary" onClick={() => handleEdit(t)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(t.id)}>
                    <DeleteIcon />
                  </IconButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TournamentDrawer
        open={open}
        onClose={() => setOpen(false)}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editTournament={editTournament}
      />
    </div>
  );
};

export default Tournaments;

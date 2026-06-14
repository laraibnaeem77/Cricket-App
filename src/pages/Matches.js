import React, { useState } from "react";
import matchesData from "../data/matchesData";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";
import MatchDrawer from "../components/MatchDrawer";
import "../styles/Matches.css";

const Matches = () => {
  const [matches, setMatches] = useState(matchesData);
  const [open, setOpen] = useState(false);
  const [editMatch, setEditMatch] = useState(null);
  const navigate = useNavigate();

  const handleAdd = (match) => setMatches([...matches, match]);
  const handleDelete = (id) => setMatches(matches.filter(m => m.id !== id));
  const handleEdit = (match) => { setEditMatch(match); setOpen(true); };
  const handleUpdate = (updatedMatch) => setMatches(matches.map(m => m.id === updatedMatch.id ? updatedMatch : m));

  return (
    <div className="matches-page">
      <div className="matches-container">
        <div className="matches-header">
          <h2>Matches 🤝</h2>
          <IconButton color="primary" onClick={() => { setEditMatch(null); setOpen(true); }}>
            <AddIcon />
          </IconButton>
        </div>

        <table className="matches-table">
          <thead>
            <tr>
              <th>Match</th>
              <th>Date</th>
              <th>Venue</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {matches.map((match) => (
              <tr key={match.id}>
                <td>{match.team1} vs {match.team2}</td>
                <td>{match.date}</td>
                <td>{match.venue}</td>
                <td className="actions-cell">
                  {match.status === "LIVE" && (
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => navigate("/scorecard", { state: { match } })}
                    >
                      🟢
                    </Button>
                  )}
                  <IconButton color="primary" onClick={() => handleEdit(match)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(match.id)}>
                    <DeleteIcon />
                  </IconButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MatchDrawer
        open={open}
        onClose={() => setOpen(false)}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editMatch={editMatch}
      />
    </div>
  );
};

export default Matches;

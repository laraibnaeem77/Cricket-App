import React, { useState } from "react";
import { IconButton, Card, CardContent, CardMedia, Typography, Grid, Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import TeamDrawer from "../components/TeamDrawer";
import teamsData from "../data/teamsData"

const Teams = () => {
  const [teams, setTeams] = useState(teamsData);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editTeam, setEditTeam] = useState(null);

  const handleAddTeam = (team) => {
    setTeams([...teams, team]);
  };

  const handleUpdateTeam = (updatedTeam) => {
    setTeams(teams.map((t) => (t.id === updatedTeam.id ? updatedTeam : t)));
  };

  const handleDeleteTeam = (id) => {
    setTeams(teams.filter((t) => t.id !== id));
  };

  const openDrawerForEdit = (team) => {
    setEditTeam(team);
    setDrawerOpen(true);
  };

  const openDrawerForAdd = () => {
    setEditTeam(null);
    setDrawerOpen(true);
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Teams👨‍👨
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={openDrawerForAdd}
        style={{ marginBottom: 20 }}
      >
        Add Team
      </Button>

      <Grid container spacing={3}>
        {teams.map((team) => (
          <Grid item xs={12} sm={6} md={4} key={team.id}>
            <Card>
              {team.image && (
                <CardMedia
                  component="img"
                  height="140"
                  image={team.image}
                  alt={team.name}
                  style={{ objectFit: "cover" }}
                />
              )}
              <CardContent>
                <Typography variant="h6">{team.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  Id: {team.id}
                </Typography>
                 <Typography variant="body2" color="textSecondary">
                  Name: {team.name}
                </Typography>
                 <Typography variant="body2" color="textSecondary">
                  Coach: {team.coach}
                </Typography>
                
                <div style={{ marginTop: 10 }}>
                  <IconButton color="primary" onClick={() => openDrawerForEdit(team)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="secondary" onClick={() => handleDeleteTeam(team.id)}>
                    <DeleteIcon />
                  </IconButton>
                </div>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <TeamDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onAdd={handleAddTeam}
        onUpdate={handleUpdateTeam}
        editTeam={editTeam}
      />
    </div>
  );
};

export default Teams;
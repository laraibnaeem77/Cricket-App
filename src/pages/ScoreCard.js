import React, {
  useState,
  useMemo,
  useReducer,
  useCallback,
  createContext,
  useContext,
} from "react";
import Button from "@mui/material/Button";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/ScoreCard.css";

///Custom Hook 
const useCricketCalculations = () => {
  const formatOvers = useCallback((balls) => {
    const fullOvers = Math.floor(balls / 6);
    const remainingBalls = balls % 6;
    return `${fullOvers}.${remainingBalls}`;
  }, []);

  const oversToBalls = useCallback((overs) => {
    if (!overs) return 0;
    const fullOvers = Math.floor(overs);
    const extraBalls = Math.round((overs - fullOvers) * 6);
    return fullOvers * 6 + extraBalls;
  }, []);

  const calculateRequiredRuns = useCallback((targetRuns, battingRuns) => {
    if (targetRuns <= 0)
    return 0;
    const remaining = targetRuns - battingRuns;
    return Math.max(remaining, 0);
  }, []);

  const calculateRemainingBalls = useCallback((totalOvers, battingBalls) => {
    const totalBallsAllowed = totalOvers * 6;
    return Math.max(totalBallsAllowed - battingBalls, 0);
  }, []);

  const calculateRemainingOvers = useCallback((remainingBalls) => {
    if (remainingBalls === 0) return "0.0";
    const fullOvers = Math.floor(remainingBalls / 6);
    const balls = remainingBalls % 6;
    return `${fullOvers}.${balls}`;
  }, []);

  const calculateStrikeRate = useCallback((runs, balls) => {
    return balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";
  }, []);

  const calculateEconomy = useCallback((runs, overs) => {
    const fullOvers = Math.floor(overs);
    const extraBalls = Math.round((overs - fullOvers) * 6);
    const totalBalls = fullOvers * 6 + extraBalls;
    const totalOvers = totalBalls / 6;
    return totalOvers > 0 ? (runs / totalOvers).toFixed(2) : "0.00";
  }, []);

  return {
    formatOvers,
    oversToBalls,
    calculateRequiredRuns,
    calculateRemainingBalls,
    calculateRemainingOvers,
    calculateStrikeRate,
    calculateEconomy,
  };
};

// Context for Match Data 
const MatchContext = createContext();

const useMatch = () => {
  const context = useContext(MatchContext);
  if (!context) {
    throw new Error("useMatch must be used within a MatchProvider");
  }
  return context;
};

const MatchProvider = ({ children, matchData }) => {
  return (
    <MatchContext.Provider value={matchData}>{children}</MatchContext.Provider>
  );
};

// state reducer
const ACTIONS = {
  UPDATE_BATTING: "UPDATE_BATTING",
  UPDATE_BOWLING: "UPDATE_BOWLING",
  UPDATE_BATTING_PLAYER: "UPDATE_BATTING_PLAYER",
  UPDATE_BOWLING_PLAYER: "UPDATE_BOWLING_PLAYER",
  RESET: "RESET",
};

const initialState = {
  batting: [],
  bowling: [],
};

const scorecardReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.UPDATE_BATTING:
      return { ...state, batting: action.payload };

    case ACTIONS.UPDATE_BOWLING:
      return { ...state, bowling: action.payload };

    case ACTIONS.UPDATE_BATTING_PLAYER: {
      const { index, field, value } = action.payload;
      const updated = [...state.batting];
      updated[index] = { ...updated[index], [field]: value };

      if (field === "runs" || field === "balls") {
        const runs = Number(updated[index].runs) || 0;
        const balls = Number(updated[index].balls) || 0;
        updated[index].strikeRate =
          balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";
      }

      return { ...state, batting: updated };
    }

    case ACTIONS.UPDATE_BOWLING_PLAYER: {
      const { index, field, value } = action.payload;
      const updated = [...state.bowling];
      updated[index] = { ...updated[index], [field]: value };

      if (field === "runs" || field === "overs") {
        const runs = Number(updated[index].runs) || 0;
        const overs = updated[index].overs || 0;
        const fullOvers = Math.floor(overs);
        const extraBalls = Math.round((overs - fullOvers) * 6);
        const totalBalls = fullOvers * 6 + extraBalls;
        const totalOvers = totalBalls / 6;
        updated[index].economy =
          totalOvers > 0 ? (runs / totalOvers).toFixed(2) : "0.00";
      }

      return { ...state, bowling: updated };
    }

    case ACTIONS.RESET:
      return initialState;

    default:
      return state;
  }
};

//  Custom Hook 
const useScorecardState = (initialBatting = [], initialBowling = []) => {
  const [state, dispatch] = useReducer(scorecardReducer, {
    ...initialState,
    batting: initialBatting,
    bowling: initialBowling,
  });

  const { calculateStrikeRate, calculateEconomy } = useCricketCalculations();

  const handleBattingChange = useCallback((index, field, value) => {
    dispatch({
      type: ACTIONS.UPDATE_BATTING_PLAYER,
      payload: { index, field, value },
    });
  }, []);

  const handleBowlingChange = useCallback((index, field, value) => {
    dispatch({
      type: ACTIONS.UPDATE_BOWLING_PLAYER,
      payload: { index, field, value },
    });
  }, []);

  const updateBattingStats = useCallback(() => {
    const updatedBatting = state.batting.map((player) => ({
      ...player,
      strikeRate: calculateStrikeRate(
        Number(player.runs) || 0,
        Number(player.balls) || 0
      ),
    }));
    dispatch({ type: ACTIONS.UPDATE_BATTING, payload: updatedBatting });
  }, [state.batting, calculateStrikeRate]);

  const updateBowlingStats = useCallback(() => {
    const updatedBowling = state.bowling.map((player) => ({
      ...player,
      economy: calculateEconomy(
        Number(player.runs) || 0,
        Number(player.overs) || 0
      ),
    }));
    dispatch({ type: ACTIONS.UPDATE_BOWLING, payload: updatedBowling });
  }, [state.bowling, calculateEconomy]);

  return {
    state,
    dispatch,
    handleBattingChange,
    handleBowlingChange,
    updateBattingStats,
    updateBowlingStats,
  };
};

const ScoreCardContent = () => {
  const navigate = useNavigate();
  const match = useMatch();

  const { state, handleBattingChange, handleBowlingChange } = useScorecardState(
    match?.scoreCard?.batting || [],
    match?.scoreCard?.bowling || []
  );

  const { batting, bowling } = state;

  const {
    formatOvers,
    oversToBalls,
    calculateRequiredRuns,
    calculateRemainingBalls,
    calculateRemainingOvers,
  } = useCricketCalculations();

  // Memo
  const battingRuns = useMemo(
    () => batting.reduce((sum, p) => sum + (Number(p.runs) || 0), 0),
    [batting]
  );

  const battingWickets = useMemo(
    () => batting.filter((p) => p.out).length,
    [batting]
  );

  const battingBalls = useMemo(
    () => batting.reduce((sum, p) => sum + (Number(p.balls) || 0), 0),
    [batting]
  );

  const battingOvers = useMemo(() => {
    return formatOvers(battingBalls);
  }, [battingBalls, formatOvers]);

  const bowlingOvers = useMemo(() => {
    const totalBalls = bowling.reduce(
      (sum, p) => sum + oversToBalls(p.overs),
      0
    );
    return formatOvers(totalBalls);
  }, [bowling, formatOvers, oversToBalls]);

  const bowlingWickets = useMemo(
    () => bowling.reduce((sum, p) => sum + (Number(p.wickets) || 0), 0),
    [bowling]
  );

  const targetRuns = useMemo(() => match?.targetRuns || 0, [match]);
  const totalOvers = useMemo(() => match?.totalOvers || 20, [match]);

  const requiredRuns = useMemo(() => {
    return calculateRequiredRuns(targetRuns, battingRuns);
  }, [targetRuns, battingRuns, calculateRequiredRuns]);

  const remainingBalls = useMemo(() => {
    return calculateRemainingBalls(totalOvers, battingBalls);
  }, [totalOvers, battingBalls, calculateRemainingBalls]);

  const remainingOvers = useMemo(() => {
    return calculateRemainingOvers(remainingBalls);
  }, [remainingBalls, calculateRemainingOvers]);

  // Callback function
  const handleBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  if (!match) return <p>No match data found</p>;

  return (
    <div className="scorecard">
      <h2 className="live-match">Score Card</h2>
      <h3 className="mainbar">
        {match.team1} vs {match.team2}
      </h3>

      <div className="tables-container">
        <div className="table-box">
          <h4>Africa (Bowling 🥎)</h4>
          <table>
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Name</th>
                <th>Overs</th>
                <th>Maidens</th>
                <th>Runs</th>
                <th>Wickets</th>
                <th>Eco</th>
              </tr>
            </thead>
            <tbody>
              {bowling.map((player, index) => (
                <tr key={index}>
                  <td>
                    <input
                      value={player.name || ""}
                      onChange={(e) =>
                        handleBowlingChange(index, "name", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="0.1"
                      value={player.overs || ""}
                      onChange={(e) =>
                        handleBowlingChange(index, "overs", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={player.maidens || 0}
                      onChange={(e) =>
                        handleBowlingChange(index, "maidens", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={player.runs || 0}
                      onChange={(e) =>
                        handleBowlingChange(index, "runs", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={player.wickets || 0}
                      onChange={(e) =>
                        handleBowlingChange(index, "wickets", e.target.value)
                      }
                    />
                  </td>
                  <td>{player.economy || "0.00"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bowlingfinal-score">
            <p>Overs: {bowlingOvers}</p>
            <p>Wickets Taken: {bowlingWickets}</p>
          </div>
        </div>

        <div className="table-box">
          <h4>India ( Batting 🏏 )</h4>
          <table>
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Name</th>
                <th>Runs</th>
                <th>Balls</th>
                <th>4s</th>
                <th>6s</th>
                <th>SR</th>
                <th>Out</th>
              </tr>
            </thead>
            <tbody>
              {batting.map((player, index) => (
                <tr key={index}>
                  <td>
                    <input
                      value={player.name || ""}
                      onChange={(e) =>
                        handleBattingChange(index, "name", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={player.runs || 0}
                      onChange={(e) =>
                        handleBattingChange(index, "runs", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={player.balls || 0}
                      onChange={(e) =>
                        handleBattingChange(index, "balls", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                       type="number"
                       value={player.fours || 0}
                       onChange={(e) =>
                        handleBattingChange(index, "fours", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={player.sixes || 0}
                      onChange={(e) =>
                        handleBattingChange(index, "sixes", e.target.value)
                      }
                     />
                     </td>
                     <td>{player.strikeRate || "0.00"}</td>
                     <td>
                     <input
                      type="checkbox"
                      checked={player.out || false}
                      onChange={(e) =>
                        handleBattingChange(index, "out", e.target.checked)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="battingfinal-score">
            <p>Runs: {battingRuns}</p>
            <p>Wickets: {battingWickets}</p>
            <p>Overs: {battingOvers}</p>
          </div>
        </div>
      </div>

      <div className="final-score">
        <h3>Match Summary</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Total Score:</span>
            <span className="summary-value">
              {battingRuns}/{battingWickets}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Overs Played:</span>
            <span className="summary-value">{battingOvers}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Target:</span>
            <span className="summary-value">{targetRuns}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Runs Need:</span>
            <span className="summary-value">{requiredRuns}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Remaining Balls:</span>
            <span className="summary-value">{remainingBalls}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Remaining Overs:</span>
            <span className="summary-value">{remainingOvers}</span>
          </div>
        </div>
      </div>

      <br />
      <Button variant="contained" onClick={handleBack}>
        Back
      </Button>
    </div>
  );
};

//Main Component Wrapper 
const ScoreCard = () => {
  const location = useLocation();
  const match = location.state?.match || null;

  if (!match) return <p>No match data found</p>;

  return (
    <MatchProvider matchData={match}>
      <ScoreCardContent />
    </MatchProvider>
  );
};

export default ScoreCard;

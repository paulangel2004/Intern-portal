import React from 'react';

const Leaderboard = ({ players }) => {
    return (
        <div className="leaderboard-container">
            <header className="leaderboard-header">
                <h1>Top Players</h1>
            </header>
            <div className="leaderboard-table-wrapper">
                <table className="leaderboard-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Player</th>
                            <th style={{ textAlign: 'right' }}>Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map((player, index) => (
                            <LeaderboardItem key={player.id} player={player} rank={index + 1} />
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="leaderboard-controls">
                <button className="btn btn-primary-pulse">Refresh Leaderboard</button>
                <button className="btn">View All</button>
                {/* Add more buttons as needed */}
            </div>
        </div>
    );
};

const LeaderboardItem = ({ player, rank }) => {
    const getRankClass = (rank) => {
        if (rank === 1) return 'top-1';
        if (rank === 2) return 'top-2';
        if (rank === 3) return 'top-3';
        return '';
    };

    return (
        <tr className={getRankClass(rank)}>
            <td className="rank">{rank}</td>
            <td className="player-name">{player.name}</td>
          <td className="score">{player.donations}</td>

        </tr>
    );
};

export default Leaderboard;
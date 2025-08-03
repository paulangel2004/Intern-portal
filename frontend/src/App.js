import React, { useState, useEffect } from 'react';

// This file contains all the components and styles for the frontend.
// It is a single, self-contained React application.

// A simple 'styles' constant to hold the CSS for the application.
// This is done to make the immersive artifact self-contained.
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');

:root {
    /* Updated Colors for a more vibrant, modern look */
    --primary-color: #00bcd4; /* Cyan-Blue */
    --secondary-color: #f0f4f8; /* Light gray for backgrounds */
    --background-color: #121f3d; /* Deep blue background */
    --accent-purple: #8e2de2; /* Amethyst purple */
    --card-background: rgba(255, 255, 255, 0.08); /* More subtle glass effect */
    --card-border: rgba(255, 255, 255, 0.2);
    --text-color: #e0e0e0;
    --text-highlight: #00bcd4; /* CHANGED: Heading color back to cyan-blue */
    --shadow-color: rgba(0, 0, 0, 0.3);
    --font-primary: 'Poppins', sans-serif;
    --font-secondary: 'Inter', sans-serif;
    --card-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}

body {
    margin: 0;
    font-family: var(--font-secondary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: linear-gradient(135deg, #1c2a41, #0f2027, #2c5364); /* Refined gradient */
    color: var(--text-color);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: background 0.5s ease;
}

.app-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    min-height: 100vh;
}

/* --- General Card & Container Styles --- */
.dashboard-container,
.login-container,
.leaderboard-container,
.signup-container {
    width: 90%;
    max-width: 900px;
    padding: 3rem;
    border-radius: 20px;
    background-color: var(--card-background);
    border: 1px solid var(--card-border);
    box-shadow: var(--card-shadow);
    backdrop-filter: blur(15px); /* Stronger blur for glassmorphism */
    -webkit-backdrop-filter: blur(15px);
    text-align: center;
    animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

/* --- Header Styles --- */
.dashboard-header h1,
.login-title,
.leaderboard-header h1,
.signup-title {
    font-family: var(--font-primary);
    font-size: 2.5rem; /* Heading font size reduced */
    font-weight: 700;
    margin-bottom: 2.5rem;
    text-shadow: 0 0 15px rgba(0, 188, 212, 0.4); /* CHANGED: Neon-like glow to match the new color */
    color: var(--text-highlight);
}

/* --- Button Styles --- */
.button {
    font-family: var(--font-primary);
    font-size: 1.1rem;
    font-weight: 600;
    padding: 0.9rem 2rem;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    background: linear-gradient(45deg, var(--primary-color), var(--accent-purple));
    color: var(--secondary-color);
    box-shadow: 0 6px 20px rgba(0, 188, 212, 0.4);
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    margin: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.button:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 188, 212, 0.6);
}

.button:active {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 188, 212, 0.3);
}

/* NEW: Styles for buttons that look like links */
.link-button {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: color 0.3s ease;
    text-transform: none;
    letter-spacing: normal;
}

.link-button:hover {
    color: var(--accent-purple);
    transform: none;
    box-shadow: none;
}

/* --- Login Page Specific Styles --- */
.login-card, .signup-card {
    background: none;
    box-shadow: none;
    border: none;
}

.login-form, .signup-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    width: 100%;
    max-width: 450px;
    margin: auto;
}

.input-field {
    width: 100%;
    padding: 1.2rem;
    border-radius: 12px;
    border: 1px solid var(--card-border);
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-color);
    font-size: 1.1rem;
    transition: all 0.3s ease;
    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.1);
}

.input-field::placeholder {
    color: var(--text-color);
    opacity: 0.6;
}

.input-field:focus {
    outline: none;
    border-color: var(--primary-color);
    background: rgba(0, 188, 212, 0.1);
    box-shadow: 0 0 0 2px var(--primary-color);
}

.login-button, .signup-button {
    width: 100%;
    margin-top: 1rem;
}

.signup-text {
    font-size: 1rem;
    margin-top: 1.5rem;
    color: var(--text-secondary);
}

.signup-link {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s ease;
}

.signup-link:hover {
    color: var(--accent-purple);
}

/* --- Dashboard Page Specific Styles --- */
.dashboard-main {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.dashboard-card {
    background: var(--card-background);
    padding: 2rem;
    border-radius: 15px;
    border: 1px solid var(--card-border);
    box-shadow: var(--card-shadow);
    text-align: left;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.dashboard-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 40px rgba(31, 38, 135, 0.5);
}

.user-info-card h2 {
    font-family: var(--font-primary);
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
    color: var(--secondary-color);
}

.user-info-card p {
    font-size: 1.2rem;
    line-height: 1.8;
}

.highlight-text {
    font-weight: 700;
    color: var(--primary-color);
    text-shadow: 0 0 5px rgba(0, 188, 212, 0.2);
}

.rewards-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
}

.reward-item {
    padding: 1rem 1.5rem;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.reward-item:hover {
    background: rgba(0, 188, 212, 0.1);
    transform: scale(1.02);
}

.reward-item.unlocked {
    color: #38c172;
    font-weight: 600;
}

.reward-status {
    font-size: 0.9rem;
    opacity: 0.8;
}

.dashboard-nav {
    margin-top: 2rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
}

/* --- Leaderboard Page Specific Styles --- */
.leaderboard-table-wrapper {
    overflow-x: auto;
    width: 100%;
}

.leaderboard-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0 15px; /* More space between rows */
    text-align: left;
}

.leaderboard-table thead th {
    font-family: var(--font-primary);
    font-weight: 600;
    font-size: 1rem;
    padding: 1.2rem 1.5rem;
    color: var(--text-color);
    text-transform: uppercase;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 12px;
}

.leaderboard-table tbody tr {
    background: var(--card-background);
    border-radius: 12px;
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.leaderboard-table tbody tr:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 188, 212, 0.3);
}

.leaderboard-table td {
    padding: 1.2rem 1.5rem;
    font-size: 1.2rem;
}

.leaderboard-table .rank {
    font-weight: 700;
    color: var(--primary-color);
}

.leaderboard-nav {
    margin-top: 2rem;
}

.right-align {
    text-align: right;
}

/* --- Media Queries for Responsiveness --- */
@media (max-width: 768px) {
    .dashboard-container,
    .login-container,
    .leaderboard-container,
    .signup-container {
        padding: 1.5rem;
        width: 95%;
    }
    
    .dashboard-header h1,
    .login-title,
    .leaderboard-header h1,
    .signup-title {
        font-size: 2rem; /* Heading font size reduced */
        margin-bottom: 1.5rem;
    }

    .button {
        width: 100%;
        margin: 0.5rem 0;
        padding: 0.8rem 1.5rem;
    }

    .dashboard-nav {
        display: flex;
        flex-direction: column;
    }

    .leaderboard-table td,
    .leaderboard-table th {
        font-size: 0.9rem;
        padding: 0.75rem;
    }
}
`;

// App.js
// The main component that handles state-based routing for the application.
const App = () => {
    const [page, setPage] = useState('login'); // 'login', 'signup', 'dashboard', or 'leaderboard'
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // This useEffect will "simulate" a session for demonstration purposes.
    useEffect(() => {
        if (isLoggedIn && page === 'login') {
            setPage('dashboard');
        }
    }, [isLoggedIn, page]);

    const handleLogin = () => {
        console.log('Login successful, navigating to dashboard.');
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        console.log('Logging out, navigating to login page.');
        setIsLoggedIn(false);
        setPage('login');
    };
    
    // NEW: Function to handle signup
    const handleSignup = () => {
        console.log('Signup successful, navigating back to login.');
        setPage('login');
    };

    const navigate = (destination) => {
        setPage(destination);
    };

    let content;
    if (!isLoggedIn) {
        if (page === 'signup') {
            content = <SignupPage navigate={navigate} onSignup={handleSignup} />;
        } else {
            content = <LoginPage navigate={navigate} onLogin={handleLogin} />;
        }
    } else if (page === 'dashboard') {
        content = <DashboardPage navigate={navigate} handleLogout={handleLogout} />;
    } else if (page === 'leaderboard') {
        content = <LeaderboardPage navigate={navigate} />;
    }

    return (
        <>
            <style>{styles}</style>
            <div className="app-container">
                {content}
            </div>
        </>
    );
};

// LoginPage.js
// This component now accepts a navigate prop.
const LoginPage = ({ onLogin, navigate }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Attempting login with:', { username, password });
        onLogin();
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Intern Portal</h1>
                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="input-field"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-field"
                    />
                    <button type="submit" className="button login-button">
                        Login
                    </button>
                    <p className="signup-text">
                        Don't have an account? <button className="link-button" onClick={() => navigate('signup')}>Sign Up</button>
                    </p>
                </form>
            </div>
        </div>
    );
};

// NEW: SignupPage.js
const SignupPage = ({ navigate, onSignup }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Attempting signup with:', { username, password });
        onSignup();
    };

    return (
        <div className="signup-container">
            <div className="signup-card">
                <h1 className="signup-title">Sign Up</h1>
                <form className="signup-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="input-field"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-field"
                    />
                    <button type="submit" className="button signup-button">
                        Sign Up
                    </button>
                    <p className="signup-text">
                        Already have an account? <button className="link-button" onClick={() => navigate('login')}>Login</button>
                    </p>
                </form>
            </div>
        </div>
    );
};

// DashboardPage.js
// This component now accepts a handleLogout prop.
const DashboardPage = ({ navigate, handleLogout }) => {
    const [internData, setInternData] = useState(null);

    useEffect(() => {
        // Fetch data from the backend when the component mounts
        const fetchInternData = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/intern-data');
                const data = await response.json();
                setInternData(data);
            } catch (error) {
                console.error('Failed to fetch intern data:', error);
            }
        };

        fetchInternData();
    }, []);

    if (!internData) {
        return <div className="loading-container">Loading...</div>;
    }

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Intern Dashboard</h1>
            </header>
            <main className="dashboard-main">
                <div className="dashboard-card user-info-card">
                    <h2>Welcome, {internData.name}!</h2>
                    <p>
                        Referral Code: <span className="highlight-text">{internData.referralCode}</span>
                    </p>
                    <p>
                        Total Donations Raised: <span className="highlight-text">${internData.donationsRaised.toFixed(2)}</span>
                    </p>
                </div>

                <div className="dashboard-card rewards-card">
                    <h2>Rewards & Unlockables</h2>
                    <ul className="rewards-list">
                        {internData.rewards.map(reward => (
                            <li key={reward.id} className={reward.unlocked ? 'reward-item unlocked' : 'reward-item locked'}>
                                {reward.name}
                                {reward.unlocked && <span className="reward-status"> (Unlocked)</span>}
                                {!reward.unlocked && <span className="reward-status"> (Locked)</span>}
                            </li>
                        ))}
                    </ul>
                </div>

                <nav className="dashboard-nav">
                    <button className="button nav-button" onClick={() => navigate('leaderboard')}>
                        View Leaderboard
                    </button>
                    {/* The logout button now uses the new handleLogout function */}
                    <button className="button nav-button" onClick={handleLogout}>
                        Logout
                    </button>
                </nav>
            </main>
        </div>
    );
};

// LeaderboardPage.js
const LeaderboardPage = ({ navigate }) => {
    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        // Fetch data from the backend when the component mounts
        const fetchLeaderboardData = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/leaderboard');
                const data = await response.json();
                setLeaderboard(data);
            } catch (error) {
                console.error('Failed to fetch leaderboard data:', error);
            }
        };

        fetchLeaderboardData();
    }, []);

    return (
        <div className="leaderboard-container">
            <header className="leaderboard-header">
                <h1>Leaderboard</h1>
            </header>
            <div className="leaderboard-table-wrapper">
                <table className="leaderboard-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Name</th>
                            <th className="right-align">Donations Raised</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboard.map((intern) => (
                            <tr key={intern.rank}>
                                <td className="rank">{intern.rank}</td>
                                <td className="name">{intern.name}</td>
                                <td className="donations right-align">${intern.donationsRaised.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="leaderboard-nav">
                <button className="button nav-button" onClick={() => navigate('dashboard')}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default App;

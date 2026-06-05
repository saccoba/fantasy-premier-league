import './App.css';
import Card from './components/Card';
import captain from './assets/captain.png';
import transfers from './assets/transfers.png';
import fixtures from './assets/fixtures.png';
import scorers from './assets/scorers.png';
import cleansheet from './assets/cleansheet.png';
import standings from './assets/standings.png';

const App = () => {
  return (
    <div className="App">
      <h1>⚽ Premier League Fantasy Hub</h1>
      <h2>Resources and tips to improve your Fantasy Premier League team!</h2>

      <div className="card-container">
        <Card
          image={captain}
          title="Captain Picks 🧢"
          description="Discover the best captain choices for this gameweek."
          link="https://fantasy.premierleague.com/"
        />

        <Card
          image={transfers}
          title="Transfer Tips 🔁"
          description="Find smart transfers and avoid costly mistakes."
          link="https://fantasy.premierleague.com/"
        />

        <Card
          image={fixtures}
          title="Fixture Difficulty 📅"
          description="Check which teams have the easiest upcoming matches."
          link="https://www.premierleague.com/fixtures"
        />

        <Card
          image={scorers}
          title="Top Scorers ⚽"
          description="View the leading goalscorers in the Premier League."
          link="https://www.premierleague.com/stats"
        />

        <Card
          image={cleansheet}
          title="Clean Sheet Tracker 🧤"
          description="Monitor teams with strong defensive records."
          link="https://www.premierleague.com/stats"
        />

        <Card
          image={standings}
          title="League Standings 🏆"
          description="See where every Premier League club ranks."
          link="https://www.premierleague.com/tables"
        />
      </div>
    </div>
  );
};

export default App;
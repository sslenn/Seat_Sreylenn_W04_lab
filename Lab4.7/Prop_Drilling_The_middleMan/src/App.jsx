
import './App.css'

function ProfileIcon({ user }) {
  return (
    <div>
        {user}
    </div>
  );
}


function Header({ user }) {
  return (
    <header>
      <ProfileIcon user = {user} />
    </header>
  );
}

function App() {
  const user = "John Doe";

  return (
    <div>
      <Header user = {user} />
    </div>
  );
}
export default App

// objective : Create a component (ProfileIcon) that displays a user's name passed via props. Implement a Header component that acts as a "middleman," receiving the user's name as a prop from the App component and passing it down to ProfileIcon.

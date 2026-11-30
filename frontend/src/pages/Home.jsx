
import { useNavigate } from "react-router-dom";

function Home() {
  // Create navigation function
  const navigate = useNavigate();

  // Navigate to Notes page
  const handleGetStarted = () => {
    navigate("/notes");
  };

  return (
    <div className="home-page">
      <h1>Welcome to My Notes App 📝</h1>

      <p>
        Organize your thoughts, ideas and daily tasks
        in one simple place.
      </p>

      <button onClick={handleGetStarted}>
        Get Started
      </button>
    </div>
  );
}

export default Home;

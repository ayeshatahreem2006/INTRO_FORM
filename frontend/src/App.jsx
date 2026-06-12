import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [user, setUser] = useState({
    name: "",
    age: "",
    about: ""
  });

  const handle = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const save = async () => {
    await axios.post("http://localhost:5000/api/user", user);
    alert("Saved!");
  };

  return (
    <div className="page">
      <div className="form-container">

        <div className="header">
          <div>
            <h3>My Intro Application</h3>
            <p>Create Your Personal Profile</p>
          </div>

          <div className="photo-box">
            👤
          </div>
        </div>

        <h1>MY INTRO APP</h1>

        <div className="section-title">
          Personal Information
        </div>

        <div className="form-row">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={user.name}
            onChange={handle}
          />
        </div>

        <div className="form-row">
          <label>Age</label>
          <input
            type="number"
            name="age"
            placeholder="Enter your age"
            value={user.age}
            onChange={handle}
          />
        </div>

        <div className="form-row">
          <label>About You</label>
          <textarea
            name="about"
            placeholder="Tell us about yourself..."
            value={user.about}
            onChange={handle}
            rows="5"
          />
        </div>

        <button className="submit-btn" onClick={save}>
          Save Information
        </button>

      </div>
    </div>
  );
}

export default App;

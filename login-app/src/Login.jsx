import { useState } from "react";
import Input from "./Input.jsx";

// Tracks the username and validation error for the login form.
function Login(props) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  // Updates the username state whenever the user types.
  function handleChange(event) {
    setUsername(event.target.value);
  }

  // Stops empty usernames and sends a valid name to App.
  function handleClick() {
    if (username === "") {
      console.log("No username typed");
      setError("Please type a username.");
      return;
    }
    console.log("Logging in as", username);
    setError("");
    props.onLogin(username);
  }

  return (
    <form className="form">
      <Input
        type="text"
        placeholder="Username"
        value={username}
        onChange={handleChange}
      />
      <Input type="password" placeholder="Password" />
      <button type="button" onClick={handleClick}>Login</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default Login;

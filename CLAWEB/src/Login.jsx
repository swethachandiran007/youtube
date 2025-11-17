import React, { useState} from 'react'
import { useNavigate } from "react-router-dom"
import "./Login.css"

function Login({ onLogin}) {
    const [username, setUsername] = useState("");
    const [password, setpassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === "swetha" && password === "1234") {
    onLogin(username);
    navigate("/intro");
}
else {
            alert("invalid user or password!")
        }
    }

  return (
  <div className="login-bg">
    <div className="login-box">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter the password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  </div>
);

}

export default Login

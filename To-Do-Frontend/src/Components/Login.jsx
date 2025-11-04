import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [emptyUsernameErr, setEmptyUserErr] = useState("");
  const [emptyPasswordErr, setEmptyPasswordErr] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    let hasError = false;

    if (!username.trim()){
      setEmptyUserErr("UserName can't be empty")
      hasError = true;
    }

    if (!password.trim()){
      setEmptyPasswordErr("Password can't be empty" )
    }
    console.log(username);
    console.log(password);
  }
  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input
          id="username"
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <p>{emptyUsernameErr? emptyUsernameErr : ""}</p>
        <label htmlFor="password">Password: </label>
        <input
          id="password"
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p>{emptyPasswordErr? emptyPasswordErr: ""}</p>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;

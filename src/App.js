import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import Navbar from "./irrelevent/navbar";
import Button from "./irrelevent/button";
import Vehicle from "./irrelevent/example";
import Form from "./irrelevent/form";


function Header(props) {
  return <h1 className="header">{props.title}</h1>;
}

function UserCard(props) {
  return (
    <div className="userCard">
      <h2>{props.name}</h2>
      <p>Role: {props.role}</p>
    </div>
  );
}

function App() {
  const users = [
    { name: 'Alice', role: 'Developer' },
    { name: 'David', role: 'Singer' },
    { name: 'Sam', role: 'Dancer' },
  ]; 

  return (
    <div className="app">
      <Navbar />
      <Header title="User Directory" />
      <div className="cardContainer">
        {users.map((user, index) => (
          <UserCard key={index} name={user.name} role={user.role} />
        ))}
      </div>
      <Button />
      <Vehicle />
      <Form />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

export default App;
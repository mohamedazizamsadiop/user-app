import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log("Erreur :", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Liste des utilisateurs</h1>

      {listOfUser.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{user.name}</h3>
          <p>Email : {user.email}</p>
          <p>Ville : {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}
import React, { useState } from "react";

function UserProfile() {
  const players = {
    dhawal: {
      name: "dhawal",
      role: "fontend",
      country: "India",
    },
    prathamesh: {
      name: "prathamesh",
      role: "fontend/backend",
      country: "India",
    },
    aryan: {
      name: "aryan",
      role: "fontend",
      country: "India",
    },
    yash: {
      name: "yash",
      role: "backend",
      country: "India",
    },
    gaurav: {
      name: "gaurav",
      role: "fontend/backend",
      country: "India"
    }
  };

  const [player, setPlayer] = useState(null);

  return (
    <>
    <div className='container'>
    <div style={{ margin: "20px",marginTop:"50px" }}>
      <h2>User Profile Card</h2>

      <button onClick={() => setPlayer(players.dhawal)}>
        dhawal
      </button>

      <button
        onClick={() => setPlayer(players.prathamesh)}
        style={{ marginLeft: "10px" }}
      >
        prathamesh
      </button>

      <button
        onClick={() => setPlayer(players.aryan)}
        style={{ marginLeft: "10px" }}
      >
        aryan
      </button>

      <button
        onClick={() => setPlayer(players.yash)}
        style={{ marginLeft: "10px" }}
      >
        yash
      </button>

      <button
        onClick={() => setPlayer(players.gaurav)}
        style={{ marginLeft: "10px" }}
      >
       gaurav
      </button>

      {player && (
        <div
          style={{
            border: "1px solid black",
            padding: "15px",
            marginTop: "20px",
          
            margin: "20px auto",
          }}
        >
          <h3>Player Profile</h3>
          <p><strong>Name:</strong> {player.name}</p>
          <p><strong>Role:</strong> {player.role}</p>
          <p><strong>Country:</strong> {player.country}</p>
        </div>
      )}
    </div>
    </div>
    </>
  );
}

export default UserProfile;
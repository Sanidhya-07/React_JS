import React, { useState } from "react";
import "../styling/friends.css";

const Friends = () => {
  //useState
  const [friends, setFriends] = useState(["Sanidhya", "Swaroop", "Siddhant"]);

  const addNewFriend = () => {
    setFriends([...friends, "Deepak"]);
  };

  const removeOneFriend = () => {
    const n = Math.floor(Math.random() * friends.length);

    setFriends(
      friends.filter((f, index) => {
        return index !== n;
      }),
    );
  };

  return (
    <section>
      {friends.map((f) => (
        <li key={Math.random()}>{f}</li>
      ))}

      <button onClick={addNewFriend}>Add Friend</button>
      <button onClick={removeOneFriend}>Remove Friend</button>
    </section>
  );
};

export default Friends;

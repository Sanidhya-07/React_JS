import React from 'react';

const ProfileCard = ({ name, age, greeting, children }) => {
  return (
    <div>
      <h1>Name: {name}</h1>
      <h2>Age: {age}</h2>
      <div>{greeting}</div>
      <div>{children}</div>
    </div>
  );
};

export default ProfileCard;
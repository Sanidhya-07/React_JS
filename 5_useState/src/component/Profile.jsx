import React, { useState } from "react";

export const Profile = () => {
  const [profile, setProfile] = useState({
    Name: "",
    Age: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <div>
      <h1>My Profile</h1>

      <div>
        <label>
          {" "}
          Name :
          <input
            type="text"
            name="Name"
            value={profile.Name}
            onChange={handleChange}
          />
        </label>
      </div>
      
      <div>
        <label>
          {" "}
          Age :
          <input
            type="number"
            name="Age"
            value={profile.Age}
            onChange={handleChange}
          />
        </label>
      </div>

      <h3>Profile Information : </h3>
      <h4>Name : {profile.Name}</h4>
      <h4>Age : {profile.Age}</h4>
    </div>
  );
};


export default Profile;
import React from 'react';
import ProfileCard from './ProfileCard';

const Profile = () => {
  return (
    <div>
      <h1>Profile card challenge</h1>

      <ProfileCard
        name="Bob"
        age={22}
        greeting={
          <div>
            <strong>Hello Bob, keep going ...!</strong>
          </div>
        }
      >
        <p>Hobbies: reading, swimming</p>
        <button>Contact</button>
      </ProfileCard>

      <ProfileCard
        name="Alex"
        age={28}
        greeting={
          <div>
            <strong>Hello Alex, keep going ...!</strong>
          </div>
        }
      >
        <p>Hobbies: reading, playing cricket</p>
        <button>Contact</button>
      </ProfileCard>
    </div>
  );
};

export default Profile;
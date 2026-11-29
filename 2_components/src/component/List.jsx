import React from "react";

const List = () => {
//   const numbers = [1, 2, 3, 4, 5];

    const users = [
    {
        id:1,
        username: "rahul123",
        email: "rahul@gmail.com",
        location: "Pune"
    },
    {
        id:2,
        username: "priya456",
        email: "priya@gmail.com",
        location: "Mumbai"
    },
    {
        id:3,
        username: "amit789",
        email: "amit@gmail.com",
        location: "Delhi"
    },
    {
        id:4,
        username: "neha101",
        email: "neha@gmail.com",
        location: "Bangalore"
    },
    {
        id:5,
        username: "rohan202",
        email: "rohan@gmail.com",
        location: "Hyderabad"
    }
];

console.log(users);

  return (
    // <main>
    //   {numbers.map((element) => (
    //     <ul key={element}>
    //       <li>{element}</li>
    //     </ul>
    //   ))}
    // </main>

    <main>
        {users.map(({username, email, location}) => (
            <ul key={Element.id}>
                <li>USERNAME :{username}</li>
                <li>EMAIL : {email}</li>
                <li>LOCATION : {location}</li>
                <li>-----------------------------</li>
            </ul>

        ))}
    </main>
  );
};

export default List;

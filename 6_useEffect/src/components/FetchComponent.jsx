import React, { useEffect, useState } from "react";

const FetchComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function todo() {
      const resp = await fetch("https://jsonplaceholder.typicode.com/posts");
      const formatedResp = await resp.json();
      setData(formatedResp);
    }

    todo();
  }, []);

  return (
    <div>
      <ul>
        {data.map((item) => {
          <li key={item.id}>{item.title}</li>;
        })}
      </ul>
    </div>
  );
};

export default FetchComponent;

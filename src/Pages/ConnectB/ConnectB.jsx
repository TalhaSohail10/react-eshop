import axios from 'axios';
import React, { useState, useEffect } from 'react';

const ConnectB = () => {
  const [data, setData] = useState("");

  useEffect(() => {
   axios.get("/members")
      .then(res => {
        console.log(res.data);  // Now prints "Hello"
        setData(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>ConnectB — {data}</div>
  );
}

export default ConnectB;

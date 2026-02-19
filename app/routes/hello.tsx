import React from "react";

const Hello = () => {
  const user = { name: "User" };
  const message = (user?.name || "Guest") + " says hello";

  return (
    <div>
      <h1>Hello World!</h1>
      <>{message}</>
      <ul>
        {["item1", "item2", "item3"].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Hello;
import React from "react";

/**
 * Hello Route component demonstrating a list of items.
 */
export default function Hello() {
  return (
    <div>
      <h1>Hello World</h1>
      <ul>
        {["item1", "item2", "item3"].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
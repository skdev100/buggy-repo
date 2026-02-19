export default function Hello() {
  return (
    <div>
      <ul>
        {["item1", "item2", "item3"].map((item) => (
          <li>{item}</li>
        ))}
      </ul>
    </div>
  );
};
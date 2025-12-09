export default function ServiceCard({ title, description }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "15px",
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function ResultCard({ title, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      <h2 className="card-title">{title}</h2>
      {children}
    </div>
  );
}

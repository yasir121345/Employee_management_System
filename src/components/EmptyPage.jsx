export default function EmptyPage({ description, icon: Icon, title }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-heading">
        <div>
          <p className="welcome-date">WORKSPACE</p>
          <h2>{title}</h2>
          <p className="welcome-subtitle">{description}</p>
        </div>
      </div>
      <div className="placeholder-panel">
        <span className="placeholder-icon"><Icon /></span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </section>
  );
}

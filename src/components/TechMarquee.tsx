const disciplines = ["UX/UI", "Frontend", "3D", "Multimedia"];

function TechMarquee() {
  return (
    <div className="discipline-band">
      <ul className="shell" aria-label="Disciplinas">
        {disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}
      </ul>
    </div>
  );
}

export default TechMarquee;

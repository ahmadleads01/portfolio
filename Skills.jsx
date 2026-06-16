function Skills() {
  return (
    <section id="skills">

      <h2>Skills</h2>

      <div className="skill">
        <p>HTML5</p>
        <progress value="95" max="100"></progress>
      </div>

      <div className="skill">
        <p>CSS3</p>
        <progress value="90" max="100"></progress>
      </div>

      <div className="skill">
        <p>JavaScript</p>
        <progress value="85" max="100"></progress>
      </div>

      <div className="skill">
        <p>Python</p>
        <progress value="60" max="100"></progress>
      </div>

    </section>
  );
}

export default Skills;
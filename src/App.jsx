const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D",
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF",
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB",
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00",
  },
  {
    skill: "Java",
    level: "advanced",
    color: "#4973d5ff",
  },
  {
    skill: "Python",
    level: "intermediate",
    color: "#f2435dff",
  },
];

function Avatar() {
  return <img className="avatar" src="profile.png" alt="My avatar" />;
}

function Intro() {
  return (
    <div className="intro">
      <h3>Zhenishbek Orozakhunov</h3>
      <p>
        I am a front-end developer who is continuously exploring and mastering
        new technologies. I believe in lifelong learning and strive to grow my
        skills every day.
      </p>
    </div>
  );
}

function Skill({ skill, color, level }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{skill}</span>
      <span>
        {level === "advanced" && "💪"}
        {level === "intermediate" && "👍"}
        {level === "beginner" && "⭐"}
      </span>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((item) => (
        <Skill skill={item.skill} color={item.color} level={item.level} />
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <div className="card">
        <Avatar />

        <div class="data">
          <Intro />

          <SkillList />
        </div>
      </div>
    </>
  );
}

export default App;

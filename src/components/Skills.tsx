const Skills = () => {
  const skills = ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"];
  return (
    <section id="skills" className="bg-gray-100 py-20 px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <div key={skill} className="bg-white rounded-full py-2 px-4 shadow-md">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

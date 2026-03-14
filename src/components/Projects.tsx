const Projects = () => {
  const projects = [
    { name: "Project One", description: "This is the first project." },
    { name: "Project Two", description: "This is the second project." },
    { name: "Project Three", description: "This is the third project." },
  ];
  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.name} className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-700">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

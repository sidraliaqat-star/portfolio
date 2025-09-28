import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProjectCard from "../../components/Projectcard";

export default function ProjectsPage() {
  const projects = Array.from({ length: 10 }, (_, i) => ({
    title: `Project ${i + 1}`,
    description: `This is a short description of project ${i + 1}.`,
  }));

  return (
    <main>
      <Header />
      <section className="container mx-auto py-16">
        <h1 className="text-3xl font-bold text-center mb-8">My Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={idx}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

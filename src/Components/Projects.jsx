
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "Web Development",
      description: "A modern online shopping platform with product browsing and cart functionality.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
    },
    {
      id: 2,
      title: "Finance Dashboard",
      category: "UI/UX Design",
      description: "A clean financial dashboard for tracking business performance.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
    },
    {
      id: 3,
      title: "Business Website",
      category: "Web Development",
      description: "A professional website designed to improve a company's online presence.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
    },
    {
      id: 4,
      title: "Mobile App Design",
      category: "Mobile Design",
      description: "An intuitive mobile application interface with a simple user experience.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=800"
    },
    {
      id: 5,
      title: "Analytics Platform",
      category: "Data Solutions",
      description: "A platform for viewing reports and understanding business data.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
    },
    {
      id: 6,
      title: "Creative Agency",
      category: "Branding",
      description: "A digital identity and website for a creative business.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800"
    }
  ];

  return (
    <section
      id="projects"
      className="bg-gray-50 px-[1rem] md:px-[2rem] lg:px-[4rem] py-[4rem] md:py-[6rem]"
    >
      <div className="max-w-[80rem] mx-auto">

        <div className="text-center max-w-[40rem] mx-auto mb-[3rem]">
          <p className="text-green-700 font-semibold text-[0.9rem]">
            OUR PORTFOLIO
          </p>

          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-green-950 mt-[0.75rem]">
            Projects We've Built
          </h2>

          <p className="text-gray-600 mt-[1rem]">
            Explore some of our creative and digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              category={project.category}
              description={project.description}
              image={project.image}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;

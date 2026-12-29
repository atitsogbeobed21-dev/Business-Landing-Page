
const ProjectCard = ({ title, category, description, image }) => {
  return (
    <article className="bg-white rounded-[1rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">

      <img
        src={image}
        alt={title}
        loading="lazy"
        className="w-full h-[13rem] object-cover"
      />

      <div className="p-[1.5rem]">

        <p className="text-green-700 text-[0.8rem] font-semibold">
          {category}
        </p>

        <h3 className="text-[1.25rem] font-bold text-green-950 mt-[0.5rem]">
          {title}
        </h3>

        <p className="text-gray-600 text-[0.9rem] mt-[0.75rem] leading-relaxed">
          {description}
        </p>

        <a
          href="#contact"
          className="inline-block mt-[1.25rem] text-green-800 font-semibold hover:text-green-600"
        >
          View Project →
        </a>

      </div>
    </article>
  );
};

export default ProjectCard;


const ServiceCard = ({ title, description, icon }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-[1rem] p-[1.5rem] shadow-sm hover:shadow-lg transition-shadow">

      <div className="w-[3rem] h-[3rem] bg-lime-100 rounded-[0.75rem] flex items-center justify-center text-green-900 text-[1.5rem] mb-[1.5rem]">
        {icon}
      </div>

      <h3 className="text-[1.25rem] font-bold text-green-950 mb-[0.75rem]">
        {title}
      </h3>

      <p className="text-gray-600 text-[0.95rem] leading-relaxed">
        {description}
      </p>

      <a
        href="#contact"
        className="inline-block mt-[1.5rem] text-green-800 font-semibold hover:text-green-600"
      >
        Learn More →
      </a>

    </div>
  );
};

export default ServiceCard;


import ServiceCard from "./ServicesCard";

const Services = () => {

  const services = [
    {
      id: 1,
      icon: "💻",
      title: "Web Development",
      description:
        "We build responsive and modern websites that help businesses establish a strong online presence."
    },
    {
      id: 2,
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "We create beautiful and user-friendly interfaces that make digital experiences enjoyable."
    },
    {
      id: 3,
      icon: "📈",
      title: "Digital Marketing",
      description:
        "We help businesses reach more customers and grow through effective digital strategies."
    },
    {
      id: 4,
      icon: "📱",
      title: "Mobile Applications",
      description:
        "We develop mobile-friendly digital experiences that connect businesses with their customers."
    },
    {
      id: 5,
      icon: "🔒",
      title: "Cybersecurity",
      description:
        "We help businesses improve digital safety and protect important information."
    },
    {
      id: 6,
      icon: "⚙️",
      title: "IT Consulting",
      description:
        "We provide technology guidance to help businesses make smarter digital decisions."
    }
  ];

  return (
    <section
      id="services"
      className="bg-gray-50 px-[1rem] md:px-[2rem] lg:px-[4rem] py-[4rem] md:py-[5rem]"
    >

      <div className="max-w-[80rem] mx-auto">

        {/* Heading */}
        <div className="text-center max-w-[40rem] mx-auto mb-[3rem]">

          <p className="text-green-700 font-semibold text-[0.9rem] mb-[0.75rem]">
            WHAT WE OFFER
          </p>

          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-green-950">
            Our Professional Services
          </h2>

          <p className="text-gray-600 mt-[1rem] leading-relaxed">
            We provide innovative digital solutions to help
            businesses grow, compete and succeed.
          </p>

        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Services;

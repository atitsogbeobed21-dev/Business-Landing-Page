
const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Daniel Mensah",
      role: "Business Owner",
      message:
        "Buildora transformed our online presence. Their team delivered a modern website that helped our business grow.",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "Marketing Manager",
      message:
        "The team understood our needs and created a digital solution that made our work easier and more effective.",
    },
    {
      id: 3,
      name: "Michael Brown",
      role: "Startup Founder",
      message:
        "Professional service, excellent communication, and a great final product. I highly recommend Buildora.",
    },
  ];

  return (
    <section className="bg-green-50 px-[1rem] md:px-[2rem] lg:px-[4rem] py-[4rem] md:py-[5rem]">
      <div className="max-w-[80rem] mx-auto">
        <div className="text-center mb-[3rem]">
          <p className="text-green-700 font-semibold text-[0.85rem]">
            CLIENT FEEDBACK
          </p>

          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-green-950 mt-[0.75rem]">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 mt-[1rem] max-w-[38rem] mx-auto">
            Discover what people say about working with our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="bg-white p-[1.5rem] rounded-[1rem] shadow-sm border border-gray-100"
            >
              <p className="text-lime-600 text-[1.5rem] mb-[1rem]">
                ★★★★★
              </p>

              <p className="text-gray-600 leading-relaxed">
                "{item.message}"
              </p>

              <div className="mt-[1.5rem]">
                <h3 className="font-bold text-green-950">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-[0.85rem]">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

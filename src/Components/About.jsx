
const About = () => {
  const achievements = [
    { id: 1, number: "50+", label: "Projects Completed" },
    { id: 2, number: "30+", label: "Happy Clients" },
    { id: 3, number: "5+", label: "Years Experience" },
  ];

  const benefits = [
    "Experienced development team",
    "Modern and scalable solutions",
    "Customer-focused approach",
    "Reliable and secure applications",
  ];

  return (
    <section
      id="about"
      className="bg-white px-[1rem] md:px-[2rem] lg:px-[4rem] py-[4rem] md:py-[6rem]"
    >
      <div className="max-w-[80rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[3rem] lg:gap-[5rem] items-center">

        {/* Left side */}
        <div>
          <span className="text-green-700 font-semibold text-[0.9rem]">
            ABOUT BUILDORA
          </span>

          <h2 className="text-[2rem] md:text-[2.75rem] font-bold text-green-950 leading-tight mt-[1rem]">
            Helping Businesses Build a Better Digital Future
          </h2>

          <p className="text-gray-600 leading-relaxed mt-[1.5rem]">
            At Buildora, we believe technology should make
            business easier, smarter and more successful.
            We work with businesses to create digital
            solutions that solve real problems.
          </p>

          <p className="text-gray-600 leading-relaxed mt-[1rem]">
            From modern websites to digital strategies,
            our goal is to help businesses grow and stay
            competitive in an ever-changing digital world.
          </p>

          {/* Benefits */}
          <ul className="mt-[2rem] space-y-[1rem]">
            {benefits.map((benefit, index) => (
              <li
                key={index}
                className="flex items-center gap-[0.75rem] text-gray-700"
              >
                <span className="text-green-700 font-bold">✓</span>
                {benefit}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-block mt-[2rem] bg-green-900 text-white px-[1.5rem] py-[0.9rem] rounded-[0.5rem] hover:bg-green-800"
          >
            Work With Us →
          </a>
        </div>

        {/* Right side */}
        <div>
          <div className="bg-green-50 rounded-[1.5rem] p-[1.5rem] md:p-[2rem]">

            <div className="bg-green-900 rounded-[1rem] min-h-[16rem] md:min-h-[20rem] flex flex-col items-center justify-center text-center p-[2rem]">
              <span className="text-lime-300 text-[3rem]">✦</span>

              <h3 className="text-white text-[1.75rem] font-bold mt-[1rem]">
                Building Digital Success
              </h3>

              <p className="text-green-100 mt-[0.75rem]">
                Innovation, creativity and technology
                working together.
              </p>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[1rem] mt-[1.5rem]">

              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-[1rem] rounded-[0.75rem] text-center"
                >
                  <h3 className="text-green-900 text-[1.5rem] font-bold">
                    {item.number}
                  </h3>

                  <p className="text-gray-500 text-[0.75rem] mt-[0.5rem]">
                    {item.label}
                  </p>
                </div>
              ))}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

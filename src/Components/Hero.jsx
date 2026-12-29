
const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[35rem] px-[2rem] py-[4rem] bg-white flex flex-col md:flex-row items-center justify-between gap-[3rem]"
    >
      {/* Left side */}
      <div className="w-full md:w-1/2">

        <span className="text-[0.75rem] font-bold text-green-700 bg-lime-100 px-[0.75rem] py-[0.4rem] rounded-full">
          DIGITAL SOLUTIONS THAT DRIVE GROWTH
        </span>

        <h1 className="text-[2.5rem] md:text-[3.5rem] font-bold text-green-950 leading-tight mt-[1.5rem]">
          Build a Stronger Digital Future
        </h1>

        <p className="text-[1rem] text-gray-600 mt-[1rem] leading-relaxed">
          We help businesses grow with modern websites,
          powerful applications, and data-driven strategies
          that deliver real results.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-[1rem] mt-[2rem]">

          <a
            href="#contact"
            className="bg-green-900 text-white px-[1.5rem] py-[0.9rem] rounded-[0.5rem] hover:bg-green-800"
          >
            Get Started →
          </a>

          <a
            href="#services"
            className="border border-gray-200 text-green-900 px-[1.5rem] py-[0.9rem] rounded-[0.5rem] hover:bg-gray-100"
          >
            Explore Services →
          </a>

        </div>

        {/* Benefits */}
        <div className="flex flex-wrap gap-[2rem] mt-[3rem]">

          <div>
            <h3 className="font-bold text-[0.9rem]">Fast Delivery</h3>
            <p className="text-gray-500 text-[0.8rem]">On Time, Every Time</p>
          </div>

          <div>
            <h3 className="font-bold text-[0.9rem]">Secure & Reliable</h3>
            <p className="text-gray-500 text-[0.8rem]">Built for Performance</p>
          </div>

          <div>
            <h3 className="font-bold text-[0.9rem]">Results Driven</h3>
            <p className="text-gray-500 text-[0.8rem]">Focused on Growth</p>
          </div>

        </div>
      </div>

      {/* Right side: Dashboard illustration */}
      <div className="w-full md:w-1/2 bg-green-50 rounded-[2rem] p-[2rem] min-h-[20rem] flex items-center justify-center">

        <div className="w-full bg-green-950 rounded-[1rem] p-[1.5rem] shadow-xl">

          <div className="flex justify-between items-center mb-[2rem]">
            <span className="text-white font-bold">Business Overview</span>
            <span className="text-lime-300 text-[0.8rem]">Analytics</span>
          </div>

          <div className="grid grid-cols-2 gap-[1rem]">

            <div className="bg-green-800 p-[1rem] rounded-[0.75rem]">
              <p className="text-gray-300 text-[0.75rem]">Revenue</p>
              <h3 className="text-white text-[1.5rem] font-bold">+45%</h3>
            </div>

            <div className="bg-green-800 p-[1rem] rounded-[0.75rem]">
              <p className="text-gray-300 text-[0.75rem]">Growth</p>
              <h3 className="text-lime-300 text-[1.5rem] font-bold">+28%</h3>
            </div>

          </div>

          <div className="bg-green-800 rounded-[0.75rem] mt-[1rem] p-[1.5rem]">
            <p className="text-gray-300 text-[0.8rem] mb-[1rem]">
              Performance Overview
            </p>

            <div className="flex items-end gap-[0.7rem] h-[7rem]">
              {["40%", "65%", "50%", "85%", "70%", "100%"].map(
                (height, index) => (
                  <div
                    key={index}
                    style={{ height }}
                    className="flex-1 bg-lime-300 rounded-t-[0.3rem]"
                  />
                )
              )}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;

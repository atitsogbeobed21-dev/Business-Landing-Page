
const Footer = () => {
  const quickLinks = [
    { id: 1, name: "Home", link: "#home" },
    { id: 2, name: "Services", link: "#services" },
    { id: 3, name: "About", link: "#about" },
    { id: 4, name: "Projects", link: "#projects" },
    { id: 5, name: "Contact", link: "#contact" },
  ];

  return (
    <footer className="bg-green-950 text-white px-[1rem] md:px-[2rem] lg:px-[4rem] pt-[4rem] pb-[2rem]">
      <div className="max-w-[80rem] mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[3rem]">

          {/* Company information */}
          <div>
            <h2 className="text-[1.8rem] font-bold text-lime-300">
              Buildora
            </h2>

            <p className="text-gray-300 mt-[1rem] leading-relaxed max-w-[22rem]">
              Building modern digital solutions that help
              businesses grow, innovate, and succeed.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[1.1rem] font-bold mb-[1.25rem]">
              Quick Links
            </h3>

            <ul className="space-y-[0.75rem]">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className="text-gray-300 hover:text-lime-300 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="text-[1.1rem] font-bold mb-[1.25rem]">
              Contact Us
            </h3>

            <p className="text-gray-300 mb-[0.75rem]">
              Email: hello@buildora.com
            </p>

            <p className="text-gray-300 mb-[0.75rem]">
              Phone: +233 00 000 0000
            </p>

            <p className="text-gray-300">
              Location: Ghana
            </p>
          </div>

        </div>

        <div className="border-t border-green-800 mt-[3rem] pt-[1.5rem] text-center">
          <p className="text-gray-400 text-[0.85rem]">
            © {new Date().getFullYear()} Buildora. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

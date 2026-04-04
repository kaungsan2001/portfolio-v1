import Header from "@/components/web/Header";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import TechStackSection from "@/components/web/TechStackSection";
import ContactMeSection from "@/components/web/ContactMeSection";
import ProjectsSection from "@/components/web/ProjectsSection";
import AboutMeSection from "@/components/web/AboutMeSection";
import Footer from "@/components/web/Footer";
const HomePage = () => {
  return (
    <div className="">
      <main className="w-full max-w-4xl mx-auto px-5 pt-15">
        <Header />

        {/* welcome section  */}
        <section className="mt-20" id="home">
          <h2 className="text-2xl font-bold">Hi, I’m Kaung San 👋 </h2>
          <p className="text-md mt-5">
            I’m a full-stack JavaScript developer who builds responsive and
            user-friendly web applications. I focus on clean design,
            performance, and scalable back-end systems.
          </p>

          <div className="mt-3 flex items-center gap-5">
            <p>Find me on : </p>
            <div className="flex gap-5">
              <a href="https://github.com/kaungsan2001" target="_blank">
                <FaGithub className="text-2xl" />
              </a>
              <a
                href="https://www.linkedin.com/in/kaung-san-197aa13b5"
                target="_blank"
              >
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
          </div>
        </section>

        {/* projects section  */}
        <ProjectsSection />

        {/* tech stack section  */}
        <TechStackSection />

        {/* about me section  */}
        <AboutMeSection />

        {/* contact section  */}
        <ContactMeSection />
        <Footer />
      </main>
    </div>
  );
};

export default HomePage;

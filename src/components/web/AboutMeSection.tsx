const AboutMeSection = () => {
  return (
    <section className="pt-20" id="about-me">
      <h2 className="text-2xl font-bold">About Me</h2>
      <div className="mt-5">
        <div className="flex justify-between gap-10 items-center flex-col md:flex-row lg:flex-row">
          <img
            src="/me.png"
            //   src="/my-pic.jpg"
            alt="profile image"
            className="w-70 h-full rounded-2xl opacity-90"
          />
          <p>
            Hi, I’m a full-stack developer with a strong focus on JavaScript,
            passionate about building responsive and user-friendly web
            applications from front end to back end.
            <br />
            <br />
            I’m interested in both creating engaging user interfaces and
            developing efficient back-end systems, including APIs and databases.
            I enjoy solving problems, learning new technologies, and writing
            clean, maintainable code that delivers practical and scalable
            solutions.
            <br />
            <br />
            This portfolio showcases my work, skills, and growth as I continue
            to develop as a full-stack developer.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;

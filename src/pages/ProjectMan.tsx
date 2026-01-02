import "../styles/ProjectMan.css";

const ProjectMan = () => {
  return (
    <section className="project-page">

      <div className="pm-section">
        <div className="pm-left">
          <h2>
            Project <br /> Management
          </h2>

          <p>
            Images, videos, PDFs and audio files are supported. Create math
            expressions and diagrams directly from the app. Take photos with
            the mobile app and save them to a note.
          </p>

          <button className="primary-btn">
            Get Started →
          </button>
        </div>

        <div className="pm-right">
          <div className="pm-image"></div>
        </div>
      </div>
      
      <div className="pm-section reverse">
        <div className="pm-illustration">
          <div className="orbit">
            <span className="dot yellow"></span>
            <span className="dot blue"></span>
            <span className="dot green"></span>
            <span className="dot red"></span>
            <span className="dot orange"></span>

            <div className="center-logo"># </div>
          </div>
        </div>

        <div className="pm-left">
          <h2>Work together</h2>

          <p>
            With whitepace, share your notes with your colleagues and collaborate
            on them. You can also publish a note to the internet and share the
            URL with others.
          </p>

          <button className="primary-btn">
            Try it now →
          </button>
        </div>
      </div>

    </section>
  );
};

export default ProjectMan;

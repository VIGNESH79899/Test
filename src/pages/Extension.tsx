import "../styles/Extension.css";

const Extension = () => {
  return (
    <section className="extension">
      <div className="extension-container">
        
        <div className="extension-left">
          <h2>
            Use as <span>Extension</span>
          </h2>

          <p>
            Use the web clipper extension, available on Chrome and Firefox,
            to save web pages or take screenshots as notes.
          </p>

          <button className="extension-btn">
            Let’s Go →
          </button>
        </div> 

        <div className="extension-right">
          <div className="extension-image"></div>
        </div>

      </div>
    </section>
  );
};

export default Extension;
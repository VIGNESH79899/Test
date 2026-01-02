const Work = () => {
  return (
    <section className="w-full bg-[#0b3a6f] py-28">
      <div className="max-w-5xl mx-auto px-6 text-center text-white">
        
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Your work, everywhere you are
        </h2>

        <p className="text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
          Access your notes from your computer, phone or tablet by synchronising
          with various services, including whitepace, Dropbox and OneDrive.
          The app is available on Windows, macOS, Linux, Android and iOS.
          A terminal app is also available!
        </p>

        <button className="inline-flex items-center gap-2 bg-[#5da9ff] hover:bg-[#4c98ee] transition px-7 py-3 rounded-lg font-medium">
          Try Taskey →
        </button>

      </div>
    </section>
  );
};

export default Work;
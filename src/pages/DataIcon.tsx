const DataIcon = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-20">

        <div className="w-1/2">
          <h2 className="text-5xl font-bold mb-6">
            100% your data
          </h2>

          <p className="text-gray-600 leading-relaxed mb-10 max-w-xl">
            The app is open source and your notes are saved to an open format,
            so you'll always have access to them. Uses End-To-End Encryption
            (E2EE) to secure your notes and ensure no-one but yourself can
            access them.
          </p>

          <button className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 transition text-white px-7 py-3 rounded-lg font-medium">
            Read more →
          </button>
        </div>

        <div className="w-1/2 flex justify-end">
          <img
            src="src\image\Data.png"   
            alt="Data security illustration"
            className="max-w-lg w-full object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default DataIcon;

const Plan = () => {
  return (
    <section className="py-24 bg-white">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
        <p className="text-gray-600">
          Whether you want to get organized, keep your personal life on track,
          or boost workplace productivity, Evernote has the right plan for you.
        </p>
      </div>

      {/* Cards */}
      <div className="flex max-w-7xl mx-auto px-8 grid-cols-1 md:grid-cols-3 gap-10 items-start">

        {/* FREE */}
        <div className="border border-yellow-400 rounded-xl p-10">
          <h3 className="font-semibold mb-2">Free</h3>
          <p className="text-3xl font-bold mb-4">$0</p>

          <p className="text-gray-600 mb-6">
            Capture ideas and find them quickly
          </p>

          <ul className="space-y-4 text-gray-700 mb-10">
            <li>✔ Sync unlimited devices</li>
            <li>✔ 10 GB monthly uploads</li>
            <li>✔ 200 MB max. note size</li>
            <li>✔ Customize Home dashboard</li>
            <li>✔ Connect Google Calendar</li>
            <li>✔ Due dates & reminders</li>
          </ul>

          <button className="border border-yellow-400 text-yellow-500 px-6 py-3 rounded-lg font-medium hover:bg-yellow-50 transition">
            Get Started
          </button>
        </div>

        {/* PERSONAL (HIGHLIGHTED) */}
        <div className="bg-[#0b3a6f] text-white rounded-xl p-12 shadow-xl scale-105">
          <h3 className="font-semibold mb-2">Personal</h3>
          <p className="text-3xl font-bold text-yellow-400 mb-4">$11.99</p>

          <p className="text-blue-100 mb-6">
            Keep home and family on track
          </p>

          <ul className="space-y-4 mb-10">
            <li>✔ Sync unlimited devices</li>
            <li>✔ 10 GB monthly uploads</li>
            <li>✔ 200 MB max. note size</li>
            <li>✔ Customize Home dashboard</li>
            <li>✔ Connect Google Calendar</li>
            <li>✔ Due dates & reminders</li>
          </ul>

          <button className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-lg font-medium">
            Get Started
          </button>
        </div>

        {/* ORGANIZATION */}
        <div className="border border-yellow-400 rounded-xl p-10">
          <h3 className="font-semibold mb-2">Organization</h3>
          <p className="text-3xl font-bold mb-4">$49.99</p>

          <p className="text-gray-600 mb-6">
            Capture ideas and find them quickly
          </p>

          <ul className="space-y-4 text-gray-700 mb-10">
            <li>✔ Sync unlimited devices</li>
            <li>✔ 10 GB monthly uploads</li>
            <li>✔ 200 MB max. note size</li>
            <li>✔ Customize Home dashboard</li>
            <li>✔ Connect Google Calendar</li>
            <li>✔ Due dates & reminders</li>
          </ul>

          <button className="border border-yellow-400 text-yellow-500 px-6 py-3 rounded-lg font-medium hover:bg-yellow-50 transition">
            Get Started
          </button>
        </div>

      </div>
    </section>
  );
};

export default Plan;

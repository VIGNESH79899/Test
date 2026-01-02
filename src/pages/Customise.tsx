const Custom = () => {
  return (
    <section className="flex justify-center py-[100px]">
      <div className="max-w-[1300px] w-full px-[80px] flex items-center justify-between gap-[80px]">

        <div className="flex-1">
          <div className="w-full h-[380px] bg-[#cfe5ff] rounded-[6px]"></div>
        </div>

        <div className="max-w-[480px]">
          <h2 className="text-[42px] font-bold leading-[1.2] mb-5">
            Customise it to <br />
            <span className="relative">your needs</span>
          </h2>

          <p className="text-[16px] leading-[1.6] text-[#5c6b7a] mb-7">
            Customise the app with plugins, custom themes and multiple text
            editors (Rich Text or Markdown). Or create your own scripts and
            plugins using the Extension API.
          </p>

          <button className="bg-[#4da3ff] text-white px-[28px] py-[14px] rounded-[8px] text-[15px] font-semibold cursor-pointer">
            Let’s Go →
          </button>
        </div>

      </div>
    </section>
  );
};

export default Custom;
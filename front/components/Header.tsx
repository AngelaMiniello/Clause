export default function Header() {
  return (
    <div className="block">
      <section
        className="bg-[#a4d3f1] text-[#fff]"
        aria-labelledby="header-title"
      >
        <div className="relative [width:min(100%,_1200px)] min-h-[772px] mx-auto [padding:105px_80px_44px] flex flex-col max-[701px]:min-h-[600px] max-[701px]:[padding:50px_28px_36px] max-[421px]:min-h-[560px] max-[421px]:[padding:30px_24px]">
          <img
            className="self-end w-[420px] max-w-[56%] h-auto object-contain max-[701px]:w-[330px] max-[701px]:max-w-[70%] max-[421px]:max-w-[90%] max-[421px]:self-center"
            src="/reading-header.png"
            alt="A woman reading a book in a comfortable armchair"
            width="1024"
            height="1024"
            fetchPriority="high"
          />
          <div className="[width:min(84%,_650px)] mt-[34px] ml-[16%] max-[701px]:[width:min(100%,_460px)] max-[701px]:[margin:32px_auto_0]">
            <h1
              className="[margin:0_0_10px] [font-size:clamp(20px,_2vw,_26px)] font-semibold leading-[1.3]"
              id="header-title"
            >
              The modern app for every reader
            </h1>
            <p className="m-0 text-[15px] leading-[1.55] max-[701px]:text-[14px]">
              Track every book, share them with the world (or don’t!)
              <br className="max-[421px]:hidden" /> and find new life-changing
              reads.
            </p>
            <button
              className="block [margin:48px_auto_0] border-0 rounded-[999px] [padding:16px_24px] bg-[#ee8148] text-[#fff] text-[18px] leading-[1.2] cursor-default max-[701px]:mt-[32px] max-[701px]:text-[16px]"
              type="button"
              aria-disabled="true"
            >
              Get the app
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

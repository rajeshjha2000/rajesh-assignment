const ABOUT_ASSETS = {
  arrowCurve: "/assets/arrow1.png",
  arrowSwoop: "/assets/arrow2.png",
  arrowLoop: "/assets/arrow3.png",
  gate: "/assets/Gate.png",
  people: "/assets/GroupOfPeople.png",
  pin: "/assets/Pin.png",
};

export default function AboutTeam() {
  return (
    <section className="relative mt-6 flex justify-center px-4 pb-16 pt-6 sm:px-8 lg:pb-24">
      <div className="relative mx-auto w-full max-w-[1200px] rounded-[28px] px-4 py-8 sm:px-12 sm:py-10 lg:px-16 lg:py-16">
        <div className="relative grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative flex flex-col gap-12 overflow-visible">
            <div className="relative mx-auto w-full max-w-md -mt-4 rounded-[24px] bg-[#fdf2d5] px-5 py-8 text-[#273852] shadow-xl sm:-mt-[10.5rem] sm:-rotate-6 sm:px-10 sm:py-12">
              <img
                src={ABOUT_ASSETS.pin}
                alt="Paper clip"
                className="absolute right-4 -top-4 z-10 hidden w-14 sm:block"
                draggable={false}
              />
              <p className="text-base leading-7 text-[#1f3358]">
                Some craft films. Some build brands. Some curate art. We bring
                it all together – a collective of storytellers driven by one
                belief: every project deserves to be more than just a message;
                it should become a masterpiece. From first spark to final frame,
                from raw ideas to timeless visuals – we shape stories that stay
                with you.
              </p>
            </div>

            <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-end lg:-ml-20">
              <img
                src={ABOUT_ASSETS.gate}
                alt="India Gate illustration"
                className="w-36 sm:w-48 lg:w-96"
                draggable={false}
              />
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center px-2 sm:px-0">
            <img
              src={ABOUT_ASSETS.arrowSwoop}
              alt="Decorative arrow"
              className="absolute -top-12 left-8 hidden w-32 lg:block"
              draggable={false}
            />
            <p className="absolute -top-20 -left-4 hidden font-script text-2xl text-[#1f3358] lg:block">
              Film Makers
            </p>

            <img
              src={ABOUT_ASSETS.arrowCurve}
              alt="Decorative arrow"
              className="absolute -top-2 -right-8 hidden !w-20 lg:block"
              draggable={false}
            />
            <p className="absolute -top-12 -right-24 hidden font-script text-2xl text-[#1f3358] lg:block">
              Art Curators
            </p>

            <img
              src={ABOUT_ASSETS.arrowLoop}
              alt="Decorative arrow"
              className="absolute top-1/2 -left-20 hidden w-28 -translate-y-1/2 transform lg:block"
              draggable={false}
            />
            <p className="absolute top-[63%] -left-36 hidden font-script text-2xl text-[#1f3358] lg:block">
              Branding Experts
            </p>

            <img
              src={ABOUT_ASSETS.people}
              alt="Silhouette of the V Films team"
              className="relative z-10 w-full max-w-sm sm:max-w-md"
              draggable={false}
            />

            <div className="mt-12 flex flex-col items-center gap-5 text-center sm:mt-16">
              <h2 className="max-w-[20rem] font-display text-xl text-[#1f2d3d] sm:max-w-none sm:text-2xl lg:text-[26px]">
                Take a closer look at the stories V bring to life.
              </h2>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full bg-[#f9682f] px-6 py-3 font-semibold text-white shadow-[0_18px_45px_rgba(249,104,47,0.32)] transition hover:bg-[#e65a24]"
              >
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

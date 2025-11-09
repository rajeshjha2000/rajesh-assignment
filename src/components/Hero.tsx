const HERO_MANDALA = "/assets/Design.png";
const HERO_LOGO = "/assets/logo.png";

export default function Hero() {
  return (
    <section id="hero" className="relative mt-6 flex justify-center px-4">
      <div className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-[28px]">
        <div className="relative grid gap-4 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:pl-16 lg:pr-20 lg:py-32">
          <div className="flex justify-center lg:justify-start">
            <div className="relative flex w-full max-w-[420px] items-center justify-center">
              <img
                src={HERO_MANDALA}
                alt="Mandala motif"
                className="w-full max-w-[420px] opacity-90"
                draggable={false}
              />
              <img
                src={HERO_LOGO}
                alt="V Films logo"
                className="absolute w-[75%] max-w-[320px]"
                draggable={false}
              />
            </div>
          </div>

          <div className="space-y-8 sm:space-y-12 text-center">
            <h1 className="font-script text-4xl leading-snug text-[#122545] sm:text-5xl">
              Varnan is where stories find their voice and form
            </h1>
            <p className="text-lg uppercase tracking-[0.45em] text-[#d06732]">
              Films . Brands . Art
            </p>
            <p className="mx-auto max-w-xl text-sm leading-6 text-[#273852] sm:text-base">
              Since 2009, V’ve been telling stories – stories of people, their
              journeys, and the places that shape them. Some begin in polished
              boardrooms, others in humble village squares. But every story
              starts the same way – by listening with intention. V believes it
              takes trust, patience, and an eye for the unseen to capture what
              truly matters. V doesn’t just tell stories – V honours them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

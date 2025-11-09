const HEADLINE = "The storyboard reveals the breadth of our craft.";

const SERVICES = [
  {
    title: "Film Production",
    image: "/assets/Client3.png",
    tapeClass:
      "lg:!-top-1 -top-2 left-1/2 -translate-x-1/2 w-32 rotate-[-6deg] lg:-top-16 lg:-translate-x-[110%] lg:w-[150px] lg:rotate-[-8deg]",
  },
  {
    title: "Branding",
    image: "/assets/Client2.png",
    tapeClass:
      "lg:!-top-4 left-1/2 -translate-x-1/2 w-32 rotate-[-2deg] lg:-top-14 lg:-translate-x-1/2 lg:w-[148px] lg:rotate-[2deg]",
  },
  {
    title: "Art Curation",
    image: "/assets/Client1.png",
    tapeClass:
      "lg:!-top-3 left-1/2 -translate-x-1/2 w-32 rotate-[4deg] lg:-top-14 lg:translate-x-[6%] lg:w-[152px] lg:rotate-[30deg]",
  },
];

export default function Service() {
  return (
    <section
      id="service-page"
      className="relative flex min-h-screen !lg:mt-20 flex-col sm:px-8 lg:px-0 lg:overflow-hidden"
    >
      <div className="flex flex-1 flex-col items-center">
        <div className="relative z-10 mx-auto flex w-full px-4 max-w-4xl flex-col items-center text-center">
          <h1 className="font-display text-2xl leading-tight text-[#1f2d3d] sm:text-[36px]">
            {HEADLINE}
          </h1>

          <img
            src="/assets/Underline.png"
            alt="Brush underline"
            className="mt-4 w-[50rem] max-w-full"
            draggable={false}
          />
        </div>

        <div className="relative z-10 mt-10 flex w-full max-w-6xl flex-col gap-10 px-4 sm:mt-14 sm:px-6 lg:flex-row lg:justify-between lg:px-0">
          {SERVICES.map(({ title, image, tapeClass }) => (
            <div key={title} className="flex w-full justify-center">
              <figure className="relative flex w-full max-w-[260px] flex-col items-center sm:max-w-[320px] lg:max-w-[380px]">
                <img
                  src="/assets/Tape.png"
                  alt="Tape"
                  className={`pointer-events-none absolute hidden transform-gpu lg:block ${tapeClass}`}
                  draggable={false}
                />

                <img
                  src={image}
                  alt={title}
                  className="w-full object-contain"
                  draggable={false}
                />
              </figure>
            </div>
          ))}
        </div>
      </div>

      <img
        src="/assets/SerivcesFooter.png"
        alt="Decorative service footer"
        className="pointer-events-none lg:mb-16"
        draggable={false}
      />
    </section>
  );
}

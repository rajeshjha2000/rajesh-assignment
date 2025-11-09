export default function AboutUs() {
  return (
    <section
      id="about-us-page"
      className="relative flex min-h-screen justify-center px-4 sm:px-8 lg:overflow-hidden"
    >
      <div className="relative mx-auto w-full overflow-hidden max-w-[1400px]">
        <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:mt-40 flex flex-col gap-10 sm:mt-16">
            <h1 className="mx-auto max-w-[30rem] text-center font-display leading-[1.25] text-[#1f2d3d] !text-[1.65rem] sm:text-[36px] lg:text-[40px]">
              A montage of familiar faces and names.
            </h1>

            <div className="mx-auto max-w-[560px] text-center text-[16px] leading-7 text-[#273852]">
              <p>Some stories come from the biggest names.</p>
              <p>Others begin with bold, rising voices.</p>
              <p className="mt-2">
                We've been fortunate to walk alongside both – listening,
                creating, and building stories that matter.
              </p>
            </div>

            <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-4 lg:mt-16 lg:gap-0">
              <div className="z-10 w-full max-w-[260px] bg-[#fdf2d5] px-10 py-8 text-center shadow-[0_20px_50px_rgba(18,37,69,0.15)] sm:max-w-[220px] sm:px-8 sm:py-7 lg:max-w-none lg:px-12 lg:py-10 lg:rotate-[8deg]">
                <p className="text-6xl leading-none text-[#1f3358]">85+</p>
                <p className="mt-3 text-base font-medium text-[#f9682f]">
                  Projects
                </p>
              </div>

              <div className="z-20 w-full max-w-[260px] bg-[#fdf2d5] px-10 py-8 text-center shadow-[0_20px_50px_rgba(18,37,69,0.15)] sm:max-w-[220px] sm:px-8 sm:py-7 lg:-ml-8 lg:max-w-none lg:px-12 lg:py-10 lg:rotate-[8deg]">
                <p className="text-6xl leading-none text-[#1f3358]">50+</p>
                <p className="mt-3 text-base font-medium text-[#f9682f]">
                  Happy Clients
                </p>
              </div>

              <div className="z-30 w-full max-w-[260px] bg-[#fdf2d5] px-10 py-8 text-center shadow-[0_20px_50px_rgba(18,37,69,0.15)] sm:max-w-[220px] sm:px-8 sm:py-7 lg:-ml-8 lg:max-w-none lg:px-12 lg:py-10 lg:rotate-[8deg]">
                <p className="text-6xl leading-none text-[#1f3358]">10+</p>
                <p className="mt-3 text-base font-medium text-[#f9682f]">
                  Experts Team
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col gap-10">
            <div className="mx-auto w-full max-w-[32rem] rounded-[32px] px-6 mt-20 text-center sm:max-w-[36rem] sm:px-10 lg:max-w-[40rem] lg:px-12">
              <div className="space-y-4 font-script !text-4xl leading-relaxed text-[#1f3358] sm:text-[30px]">
                <p>Every project is more than just a brief –</p>
                <p>it's a new chapter waiting to be written.</p>
                <p>
                  Together, we've crafted tales that inspire, connect, and
                  endure.
                </p>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-full max-w-[640px] min-h-[320px] sm:min-h-[420px] lg:min-h-[520px]">
                <img
                  src="/assets/ClientCircle.png"
                  alt="Client logos collage"
                  className="absolute inset-0 top-12 left-2 mx-auto h-full w-[90%] max-w-[20rem] object-contain sm:max-w-[28rem] lg:left-44 lg:top-32 lg:m-0 lg:w-[38rem]"
                  draggable={false}
                />

                <img
                  src="/assets/About.png"
                  alt="Mountain illustration"
                  className="absolute bottom-0 left-1/2 w-[82%] max-w-[20rem] -translate-x-1/2 sm:bottom-8 lg:left-[62%] lg:w-[72%]"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

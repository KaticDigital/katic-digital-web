import VideoThumb from "@/public/images/Katic-Video-Thumb.png";
import ModalVideo from "@/components/modal-video";

export default function HeroHome() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-20">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl"
              data-aos="fade-up"
            >
              Grow Smarter with AI-Powered Innovation, Automation, and Business Intelligence
            </h1>

            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-indigo-200/65"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                AI. Data. Transformation. Empowering the Next Generation of Businesses.
              </p>

              {/* CTA Buttons */}
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                {/* Primary CTA */}
                <div data-aos="fade-up" data-aos-delay={400}>
                  <a
                    className="btn group mb-4 w-full transform rounded-lg bg-gradient-to-t from-indigo-600 to-indigo-500 px-6 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:shadow-indigo-500/40 sm:mb-0 sm:w-auto"
                    href="#contact"
                  >
                    <span className="relative inline-flex items-center">
                      Let's Talk AI Strategy
                      <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </a>
                </div>

                {/* Secondary CTA */}
                <div data-aos="fade-up" data-aos-delay={600}>
                  <a
                    className="btn relative w-full transform rounded-lg border border-gray-700 bg-gradient-to-b from-gray-800 to-gray-800/60 px-6 py-3 text-lg font-medium text-gray-300 shadow-md transition-all duration-300 ease-out hover:shadow-gray-500/40 hover:brightness-125 sm:ml-4 sm:w-auto"
                    href="#services"
                  >
                    Explore Our Solutions
                  </a>
                </div>
              </div>

              {/* Microcopy */}
              <p
                className="mt-5 text-sm text-indigo-200/50"
                data-aos="fade-up"
                data-aos-delay={800}
              >
                No sales pitch. Just a meaningful conversation.
              </p>
            </div>
          </div>

          <ModalVideo
            thumb={VideoThumb}
            thumbWidth={1104}
            thumbHeight={576}
            thumbAlt="Modal video thumbnail"
            video="videos/Katic-Demo.mp4"
            videoWidth={1920}
            videoHeight={1080}
          />
        </div>
      </div>
    </section>
  );
}

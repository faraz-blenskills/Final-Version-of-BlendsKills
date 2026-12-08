import { FadeIn } from "./primitives";
import { services as videoServices } from "./data";

export type ServiceItem = { name: string; description: string };

export function ServicesSection({
  services = videoServices,
}: {
  services?: readonly ServiceItem[];
}) {
  return (
    <section
      id="services"
      className="relative rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {services.map((service, i) => (
          <FadeIn
            key={service.name}
            delay={i * 0.1}
            className="flex items-start gap-6 py-8 sm:gap-10 sm:py-10 md:gap-14 md:py-12"
            style={i > 0 ? { borderTop: "1px solid rgba(12, 12, 12, 0.15)" } : undefined}
          >
            <span
              className="shrink-0 font-black leading-none text-[#0C0C0C] tabular-nums"
              style={{ fontSize: "clamp(3rem, 10vw, 140px)", minWidth: "1.3em" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-3 pt-1 sm:pt-2 md:pt-3">
              <h3
                className="font-medium uppercase text-[#0C0C0C]"
                style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
              >
                {service.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
              >
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

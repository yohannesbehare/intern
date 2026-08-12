import { Link } from "react-router-dom";
import { ArrowRight, Search, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { CITIZEN_PORTAL_IMAGES } from "@/features/citizen-portal/data/images";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={CITIZEN_PORTAL_IMAGES.heroMarket}
        alt="Small business owners at a local market in Ethiopia"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, rgba(15,23,42,0.93) 0%, rgba(15,23,42,0.82) 45%, rgba(37,99,235,0.55) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div
          className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            <ShieldCheck className="size-3.5" />
            Official Government Digital Service
          </div>

          <h1 className="text-4xl leading-[1.12] font-extrabold tracking-tight text-white md:text-5xl">
            Start your business
            <br />
            with confidence
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100/90">
            Adama City Administration provides digital services for Startup and MSE
            registration, follow-up, and business growth support.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              asChild
              className="transition-transform hover:-translate-y-0.5"
            >
              <Link to={ROUTES.registerWizard}>
                Register Your Business
                <ArrowRight />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Link to={ROUTES.trackApplication}>
                <Search />
                Check Application Status
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

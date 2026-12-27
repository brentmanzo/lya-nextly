import Image from "next/image";
import { Airflow } from "@/components/Airflow";
import { Intro } from "@/components/Intro";
import rooftop from "../../public/img/hero-rooftop.jpg";

const TAGLINE = "built for better air";

export const Hero = () => {
  return (
    <section className="hero">
      <Intro tagline={TAGLINE} targetId="tagline" />
      <div className="hero__field">
        <Image
          src={rooftop}
          alt="Air conditioning units on the roof of a large building under a deep blue sky"
          className="hero__photo"
          sizes="100vw"
          preload
          fetchPriority="high"
        />
        <Airflow />
      </div>
      <div className="container hero__text">
        <h1>
          Filters and HVAC,{" "}
          <span id="tagline" className="hero__tagline">
            {TAGLINE}
          </span>
        </h1>
        <div className="hero__side">
          <p className="lead">
            Supply, installation and maintenance for commercial and industrial
            facilities.
          </p>
          <div className="actions">
            <a href="#contact" className="btn">
              Request a quotation
            </a>
            <a
              href="/company-profile.pdf"
              target="_blank"
              rel="noopener"
              className="btn btn--clear"
            >
              Company profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

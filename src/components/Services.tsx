import Image from "next/image";
import { airFilters, hvacServices } from "@/components/data";
import condensers from "../../public/img/hero-1.jpg";

export default function Services() {
  return (
    <div id="services">
      <section className="section filters">
        <div className="container">
          <div className="split-head">
            <h2>Air filtration</h2>
            <p className="lead">
              Standard types and custom requirements, with installation and
              replacement.
            </p>
          </div>
          <ul className="filters__list">
            {airFilters.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section hvac">
        <div className="container">
          <h2>HVAC services</h2>
          <div className="hvac__grid">
            <Image
              src={condensers}
              alt="Three air conditioning condensers on a steel balcony against a white wall"
              className="hvac__photo"
              sizes="(min-width: 60rem) 528px, 100vw"
            />
            {hvacServices.map((group) => (
              <div className="hvac__tile" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

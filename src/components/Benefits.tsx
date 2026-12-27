import { approach } from "@/components/data";

export const Benefits = () => {
  return (
    <section id="company" className="company">
      <div className="container">
        <div className="split-head">
          <h2>Our approach is simple</h2>
          <p className="lead">
            LYA Dynamics aims to be a dependable partner for businesses that
            value air quality, equipment performance and operational
            reliability.
          </p>
        </div>
        <ol className="company__steps">
          {approach.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

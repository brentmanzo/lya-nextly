import { ContactForm } from "@/components/ContactForm";
import { contact } from "@/components/data";

export const Cta = () => {
  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <div className="contact__text">
          <h2>Better air starts with the right solution</h2>
          <p className="lead">
            Send us your requirements and we will assist with a quotation.
          </p>
          <dl className="contact__facts">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{contact.address}</dd>
            </div>
          </dl>
        </div>
        <div className="contact__field">
          <ContactForm className="contact__panel" />
        </div>
      </div>
    </section>
  );
};

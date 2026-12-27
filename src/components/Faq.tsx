"use client";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

export const Faq = () => {
  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <h2>Frequently asked questions</h2>
        <div className="faq__list">
          {faqdata.map((item, index) => (
            <Disclosure
              as="div"
              className="faq__item"
              key={item.question}
              defaultOpen={index === 0}
            >
              <h3>
                <DisclosureButton className="faq__question">
                  <span>{item.question}</span>
                  <ChevronDownIcon width={24} height={24} aria-hidden="true" />
                </DisclosureButton>
              </h3>
              <DisclosurePanel as="p" className="faq__answer">
                {item.answer}
              </DisclosurePanel>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
};

const faqdata = [
  {
    question: "Do you provide installation services?",
    answer:
      "Yes. LYA Dynamics provides installation and replacement services for commercial and industrial applications.",
  },
  {
    question: "Can you recommend the right filter for our facility?",
    answer:
      "Yes. We can assess your requirements and recommend a suitable filtration solution based on your HVAC system, application, operating environment, and filtration requirements.",
  },
  {
    question: "Do you offer preventive maintenance for AC and paint booths?",
    answer:
      "Yes. We offer AC preventive maintenance and paint booth PMS to help maintain equipment performance, cleanliness, and reliability.",
  },
  {
    question: "How can we request a quotation?",
    answer:
      "Simply contact us through our phone, email, or inquiry form. Provide your requirements, and our team will assist you with the appropriate solution and quotation.",
  },
];

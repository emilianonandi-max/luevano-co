"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@relume_io/relume-ui";
import React from "react";
import { RxPlus } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const faqs = [
  {
    q: "How do I book?",
    a: "DM us on Instagram @luevano.co. Tell us which artist you want and what service you're looking for. We'll get you set up from there.",
  },
  {
    q: "Do you work with all hair types?",
    a: "Yes. Our artists specialize in textured, curly, color-treated, and natural hair. Every hair type deserves a specialist. That's exactly what you'll find here.",
  },
  {
    q: "Will I be given to a student?",
    a: "Never. Every artist at Luevano & Co is a working professional and a specialist in their craft. You book a specific person, not a random chair.",
  },
  {
    q: "What's the vibe like?",
    a: "Beautiful space, great lighting, a diverse playlist, mimosas, snacks, and people who actually care about your results. It doesn't feel like a salon. It feels like your people.",
  },
  {
    q: "Do you offer kids' cuts?",
    a: "Yes. The whole family is welcome. Kids' cuts, blowouts, and special occasion styling are all available.",
  },
  {
    q: "Do you do lashes?",
    a: "Yes. Maria Luevano is our licensed esthetician offering lash extensions and lash lift & tint. DM @luevano.beauty to book directly with Maria.",
  },
];

export function Faq6() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[.75fr,1fr] lg:gap-x-20">
        <div>
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Questions
          </h2>
          <p className="md:text-md">
            Everything you need to know before your first visit.
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact us" variant="secondary" onClick={() => navigate("/book")}>
              Contact us
            </Button>
          </div>
        </div>
        <Accordion
          type="multiple"
          className="grid items-start justify-stretch gap-4"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-border-primary px-5 md:px-6"
            >
              <AccordionTrigger
                icon={
                  <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
                }
                className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
              >
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="md:pb-6">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

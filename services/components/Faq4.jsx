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

export function Faq4() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg">
        <div className="rb-12 mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Questions
          </h2>
          <p className="md:text-md">
            Everything you need to know before your appointment.
          </p>
        </div>
        <Accordion
          type="multiple"
          className="grid items-start justify-stretch gap-4"
        >
          <AccordionItem
            value="item-0"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              How long does a color appointment take?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Balayage typically runs 2.5–3.5 hours. Full color takes 90 minutes to 2 hours. We schedule accurately so you're never rushed, and neither is your color.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-1"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              How do I prepare for my appointment?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Come with clean, dry hair if possible. Bring reference photos. The more specific, the better. Tell your artist about your hair history, what products you use, and how much time you spend styling. The more context, the better the result.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-2"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              How do I maintain my color at home?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Sulfate-free shampoo, cool water, and a good weekly mask. Your artist will walk you through a routine based on your specific color and hair type before you leave. Most balayage clients refresh every 8–12 weeks.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-3"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              What if I need a color correction?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Lily has 15+ years of corrective color experience. DM us on Instagram @luevano.co with photos of your current hair and what you're hoping to achieve. We'll let you know what's realistic and what it'll take to get there.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-4"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Do you do kids' services?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Yes. Kids' cuts, blowouts, and special occasion styling are all available. The whole family is welcome.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Still have questions?
          </h4>
          <p className="md:text-md">
            DM us on Instagram @luevano.co. We'll answer anything before your first visit.
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact us" variant="secondary" onClick={() => window.open("https://instagram.com/luevano.co", "_blank")}>
              DM us on Instagram
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

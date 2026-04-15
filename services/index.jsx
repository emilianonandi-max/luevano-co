import React from "react";
import { Helmet } from "react-helmet-async";
import { SharedNavbar } from "../src/components/SharedNavbar";
import { Header69 } from "./components/Header69";
import { Layout521 } from "./components/Layout521";
import { Layout419 } from "./components/Layout419";
import { Layout358 } from "./components/Layout358";
import { Testimonial3 } from "./components/Testimonial3";
import { Cta33 } from "./components/Cta33";
import { Faq4 } from "./components/Faq4";
import { SharedFooter } from "../src/components/SharedFooter";

export default function Page() {
  return (
    <div>
      <Helmet>
        <title>Services | Luevano &amp; Co Hair Salon Lancaster CA</title>
        <meta name="description" content="Luxury hair color, extensions &amp; lashes in Lancaster, CA. Book your personal stylist at Luevano &amp; Co — the beauty salon Lancaster CA trusts." />
      </Helmet>
      <SharedNavbar />
      <Header69 />
      <Layout521 />
      <Layout419 />
      <Layout358 />
      <Testimonial3 />
      <Cta33 />
      <Faq4 />
      <SharedFooter />
    </div>
  );
}

import React from "react";
import { SharedNavbar } from "../src/components/SharedNavbar";
import { Header69 } from "./components/Header69";
import { Gallery22 } from "./components/Gallery22";
import { Gallery18 } from "./components/Gallery18";
import { Gallery10 } from "./components/Gallery10";
import { Cta33 } from "./components/Cta33";
import { SharedFooter } from "../src/components/SharedFooter";

export default function Page() {
  return (
    <div>
      <SharedNavbar />
      <Header69 />
      <Gallery22 />
      <Gallery18 />
      <Gallery10 />
      <Cta33 />
      <SharedFooter />
    </div>
  );
}

import LandingNavbar from "../components/marketing/LandingNavbar";

import Hero
from "../components/marketing/Hero";

import Features
from "../components/marketing/Features";

import Templates
from "../components/marketing/Templates";

import CTA
from "../components/marketing/CTA";

import Footer
from "../components/marketing/Footer";

import MobileDock from "../components/mobile/MobileDock";

export default function Home() {

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        overflow-hidden
      "
    >

      <LandingNavbar />

      <Hero />

      <Features />

      <Templates />

      <CTA />

      <Footer />

      <MobileDock />

    </main>
  );
}
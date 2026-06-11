import DashboardNavbar
from "../components/dashboard/DashboardNavbar";

import DashboardHero
from "../components/dashboard/DashboardHero";

import PresentationGrid
from "../components/dashboard/PresentationGrid";

import MobileDashboardDock
from "../components/dashboard/MobileDashboardDock";

export default function DashboardPage() {

  return (
    <main
      className="
        min-h-screen
        bg-[#050505]
        text-white
        overflow-hidden
      "
    >

      <DashboardNavbar />

      <DashboardHero />

      <PresentationGrid />

      <MobileDashboardDock />
    </main>
  );
}
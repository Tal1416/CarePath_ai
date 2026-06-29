import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import CollabChat from "@/components/CollabChat";
import { IMAGES } from "@/lib/assets";

const TEAM = [
  { name: "Dr. Emily Chen", role: "Physiotherapist • Online", img: IMAGES.ptFemale },
  { name: "Marcus Thorne", role: "Pharmacist • Online", img: IMAGES.pharmacist },
  { name: "Sarah Miller", role: "Secretary • Away", img: IMAGES.secretary },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar avatar={IMAGES.physician2} avatarAlt="Senior physician" subtitle="Case: Sarah Jenkins (ID: 8829)" />

      <main className="flex-1 mt-20 mb-24 px-margin-mobile md:px-margin-desktop max-w-max-width-content mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Sidebar */}
        <aside className="md:col-span-4 flex flex-col gap-md">
          <section className="glass-panel p-lg rounded-xl shadow-sm">
            <h2 className="text-label-md text-on-surface-variant uppercase tracking-wider mb-md">Active Care Team</h2>
            <div className="space-y-4">
              {TEAM.map((m) => (
                <div key={m.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-container-low transition-colors">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="w-10 h-10 rounded-full object-cover" alt={m.name} src={m.img} />
                  <div>
                    <p className="text-label-md text-on-surface">{m.name}</p>
                    <p className="text-xs text-on-surface-variant">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-error-container text-on-error-container p-lg rounded-xl shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-20">
              <Icon name="warning" size={56} />
            </div>
            <h3 className="text-label-md font-bold mb-2">Active Barrier Identified</h3>
            <p className="text-sm leading-snug">
              Patient lacks transport for scheduled PT sessions on Mondays and Wednesdays.
            </p>
            <div className="mt-4 flex gap-2">
              <button className="bg-on-error-container text-white px-3 py-1.5 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">
                Resolve Barrier
              </button>
              <button className="border border-on-error-container/20 px-3 py-1.5 rounded-full text-xs font-bold">
                Details
              </button>
            </div>
          </section>
        </aside>

        {/* Chat */}
        <CollabChat />
      </main>

      <BottomNav active="team" />
    </div>
  );
}

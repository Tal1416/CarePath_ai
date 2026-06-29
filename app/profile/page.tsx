import Link from "next/link";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import { IMAGES } from "@/lib/assets";

const SETTINGS = [
  { icon: "person", title: "Personal Information", sub: "Name, date of birth, contact" },
  { icon: "health_and_safety", title: "Insurance & Coverage", sub: "BlueCross PPO • Active" },
  { icon: "notifications", title: "Notifications", sub: "Reminders, alerts, care updates" },
  { icon: "lock", title: "Privacy & Data Sharing", sub: "Manage who can see your records" },
];

export default function ProfilePage() {
  return (
    <div className="pb-32">
      <TopBar avatar={IMAGES.patient} avatarAlt="Portrait of patient Alex" />

      <main className="mt-20 px-margin-mobile md:px-margin-desktop max-w-max-width-content mx-auto space-y-xl">
        {/* Profile header */}
        <section className="bg-white soft-card ambient-shadow rounded-xl p-lg flex items-center gap-lg">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/10 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="w-full h-full object-cover" alt="Alex Morgan" src={IMAGES.patient} />
          </div>
          <div className="flex-grow">
            <h2 className="text-headline-md text-on-surface">Alex Morgan</h2>
            <p className="font-body-md text-on-surface-variant">Knee Recovery Journey • Phase 2</p>
            <div className="inline-flex items-center gap-xs px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm mt-sm">
              <Icon name="verified" size={16} fill />
              Active Patient
            </div>
          </div>
        </section>

        {/* Settings list */}
        <section>
          <h3 className="text-headline-md mb-md">Account</h3>
          <div className="bg-white soft-card rounded-xl divide-y divide-outline-variant/30 overflow-hidden">
            {SETTINGS.map((s) => (
              <button
                key={s.title}
                className="w-full flex items-center gap-md p-md min-h-[64px] hover:bg-surface-container-low transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <Icon name={s.icon} />
                </div>
                <div className="flex-grow">
                  <p className="text-label-md">{s.title}</p>
                  <p className="text-label-sm text-on-surface-variant">{s.sub}</p>
                </div>
                <Icon name="chevron_right" className="text-on-surface-variant" />
              </button>
            ))}
          </div>
        </section>

        {/* Clinician view switch */}
        <section>
          <h3 className="text-headline-md mb-md">For Care Providers</h3>
          <Link
            href="/clinician"
            className="bg-primary-container text-white soft-card rounded-2xl p-lg flex items-center gap-lg hover:opacity-95 transition-opacity"
          >
            <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <Icon name="stethoscope" fill />
            </div>
            <div className="flex-grow">
              <p className="text-label-md text-white">Open Clinician Overview</p>
              <p className="font-body-md text-on-primary-container">Switch to the provider dashboard and patient case view.</p>
            </div>
            <Icon name="arrow_forward" className="text-white" />
          </Link>
        </section>

        <button className="w-full border-2 border-error text-error text-label-md py-3 rounded-full hover:bg-error hover:text-white transition-colors flex items-center justify-center gap-sm">
          <Icon name="logout" />
          Sign Out
        </button>
      </main>

      <BottomNav active="profile" />
    </div>
  );
}

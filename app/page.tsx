import Link from "next/link";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import TodaysTasks from "@/components/TodaysTasks";
import { IMAGES } from "@/lib/assets";

const WARNINGS = ["Sudden shortness of breath", "Sharp calf pain or swelling", "Fever above 101.5°F"];

export default function HomePage() {
  // 35% progress ring (r=40 → circumference ≈ 251.2)
  const circumference = 251.2;
  const progress = 0.35;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="pb-32">
      <TopBar avatar={IMAGES.patient} avatarAlt="Portrait of patient Alex" />

      <main className="mt-20 px-margin-mobile md:px-margin-desktop max-w-max-width-content mx-auto">
        {/* Greeting */}
        <section className="mb-xl">
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Good morning, <span className="text-primary font-bold">Alex</span>
          </h2>
          <p className="font-body-md text-on-surface-variant mt-xs">
            You&apos;re making great progress on your recovery path.
          </p>
        </section>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
          {/* Hero: pathway progress */}
          <div className="md:col-span-8 bg-white soft-card ambient-shadow rounded-xl p-lg flex flex-col md:flex-row items-center gap-lg">
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-surface-container stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeWidth="10" />
                <circle
                  className="text-secondary stroke-current progress-ring-circle"
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="40"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  strokeWidth="10"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-headline-md text-secondary font-semibold">35%</span>
              </div>
            </div>
            <div className="flex-grow text-center md:text-left">
              <div className="inline-flex items-center gap-xs px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-medium mb-sm">
                <Icon name="route" size={16} />
                ACTIVE PATHWAY
              </div>
              <h3 className="text-headline-md mb-xs">Knee Recovery Journey</h3>
              <p className="font-body-md text-on-surface-variant mb-md">
                Phase 2: Mobility Restoration. You are 4 days away from your next clinical milestone.
              </p>
              <Link
                href="/pathway"
                className="inline-block bg-primary text-on-primary px-lg py-3 rounded-full text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md shadow-primary/20"
              >
                View Full Pathway
              </Link>
            </div>
          </div>

          {/* Emergency warnings */}
          <div className="md:col-span-4 bg-error-container/30 border border-error/10 soft-card rounded-xl p-lg">
            <div className="flex items-center gap-sm text-error mb-md">
              <Icon name="warning" fill />
              <h3 className="text-label-md uppercase tracking-wider">When to call doctor</h3>
            </div>
            <ul className="space-y-md">
              {WARNINGS.map((w) => (
                <li key={w} className="flex items-start gap-md">
                  <div className="w-2 h-2 rounded-full bg-error mt-2 shrink-0" />
                  <span className="font-body-md text-on-error-container">{w}</span>
                </li>
              ))}
            </ul>
            <button className="w-full mt-lg border-2 border-error text-error text-label-md py-3 rounded-full hover:bg-error hover:text-white transition-colors flex items-center justify-center gap-sm">
              <Icon name="call" />
              Emergency Contact
            </button>
          </div>

          {/* Today's tasks (interactive) */}
          <TodaysTasks />

          {/* Recovery support banner */}
          <div className="md:col-span-12 mt-md">
            <div className="bg-primary-container text-white rounded-2xl overflow-hidden relative p-lg min-h-[200px] flex items-center">
              <div className="relative z-10 md:w-2/3">
                <h3 className="text-headline-md mb-sm">Your Recovery Support</h3>
                <p className="font-body-md text-on-primary-container mb-lg">
                  Your care team is monitoring your progress remotely. Dr. Sarah Chen reviewed your morning
                  mobility stats and noted excellent stability.
                </p>
                <div className="flex items-center gap-md">
                  <div className="flex -space-x-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" alt="Dr. Sarah Chen" src={IMAGES.doctorFemale} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" alt="Physical therapist" src={IMAGES.therapistMale} />
                    <div className="w-10 h-10 rounded-full border-2 border-primary-container bg-secondary-container text-on-secondary-container flex items-center justify-center text-label-sm font-bold">
                      +2
                    </div>
                  </div>
                  <Link href="/team" className="text-white text-label-md underline underline-offset-4 decoration-2">
                    Chat with Team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FAB */}
      <button className="fixed bottom-24 right-margin-mobile md:right-margin-desktop w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center active:scale-90 transition-transform z-40">
        <Icon name="add" size={28} />
      </button>

      <BottomNav active="home" />
    </div>
  );
}

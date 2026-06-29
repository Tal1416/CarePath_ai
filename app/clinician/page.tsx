import Link from "next/link";
import TopBar from "@/components/TopBar";
import Icon from "@/components/Icon";
import { IMAGES } from "@/lib/assets";

const VITALS = [
  { base: 30, fill: 40, tone: "secondary" },
  { base: 45, fill: 50, tone: "secondary" },
  { base: 60, fill: 75, tone: "secondary" },
  { base: 40, fill: 45, tone: "secondary" },
  { base: 80, fill: 90, tone: "secondary" },
  { base: 95, fill: 95, tone: "error" },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Today"];

const ADMIN_TASKS = [
  { icon: "history_edu", title: "Update Authorization", sub: "BlueCross PPO - Expiring in 2 days" },
  { icon: "assignment_ind", title: "Patient Consent Form", sub: "Missing digital signature for data share" },
];

export default function ClinicianPage() {
  return (
    <div className="pb-32">
      <TopBar avatar={IMAGES.clinician} avatarAlt="Dr. Julianne Mercer" subtitle="Dr. Julianne Mercer" showSearch />

      <main className="max-w-max-width-content mx-auto px-margin-mobile md:px-margin-desktop pt-lg mt-16 space-y-xl">
        {/* Patient profile */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
          <div className="flex items-start gap-lg">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg border-2 border-white shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover" alt="Samuel R. Harrison" src={IMAGES.patientElderly} />
            </div>
            <div>
              <div className="flex items-center gap-sm mb-1">
                <span className="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full text-label-sm">
                  In Progress
                </span>
                <span className="text-on-surface-variant text-label-md">ID: #OP-8821</span>
              </div>
              <h2 className="text-headline-lg text-on-surface mb-xs">Samuel R. Harrison</h2>
              <p className="font-body-md text-on-surface-variant">72 y/o • Left Total Knee Arthroplasty (Pre-Op Plan)</p>
            </div>
          </div>
          <div className="flex gap-md">
            <button className="flex items-center gap-sm bg-primary text-on-primary px-lg py-md rounded-xl text-label-md hover:opacity-90 transition-opacity shadow-md">
              <Icon name="edit_note" size={20} />
              Update Plan
            </button>
            <button className="p-md rounded-xl border border-outline-variant text-primary hover:bg-surface-container transition-colors">
              <Icon name="more_vert" />
            </button>
          </div>
        </section>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-md md:gap-gutter">
          {/* Priority alerts */}
          <div className="lg:col-span-4 bg-error-container text-on-error-container p-lg rounded-xl shadow-sm border border-error/20 flex flex-col gap-md">
            <div className="flex items-center gap-md">
              <div className="bg-error text-on-error p-2 rounded-lg">
                <Icon name="warning" />
              </div>
              <h3 className="text-headline-md font-bold">Priority Alerts</h3>
            </div>
            <div className="bg-white/40 rounded-lg p-md">
              <p className="text-label-md font-bold mb-xs">Delay Detected</p>
              <p className="font-body-md">Physical Therapy not started within 7 days of referral (Goal: &lt; 48hrs).</p>
            </div>
            <button className="mt-auto w-full bg-error text-on-error py-md rounded-lg text-label-md font-bold hover:brightness-110 transition-all flex justify-center items-center gap-sm">
              <Icon name="send" />
              Ping Patient &amp; PT Office
            </button>
          </div>

          {/* Case summary */}
          <div className="lg:col-span-8 glass-card p-lg rounded-xl shadow-md space-y-md">
            <h3 className="text-headline-md text-primary flex items-center gap-sm">
              <Icon name="description" />
              Orthopedic Case Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div className="space-y-sm">
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider">Diagnosis</p>
                <p className="text-body-lg text-on-surface">Primary Osteoarthritis, severe (M17.12)</p>
                <div className="h-px bg-outline-variant/30 w-full" />
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider">Timeline</p>
                <p className="text-body-lg text-on-surface">Surgery Scheduled: Oct 14, 2024</p>
              </div>
              <div className="space-y-sm">
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider">Care Team Leaders</p>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-primary-fixed flex items-center justify-center text-[10px] font-bold">AS</div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-secondary-fixed flex items-center justify-center text-[10px] font-bold">KL</div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-tertiary-fixed flex items-center justify-center text-[10px] font-bold">+1</div>
                </div>
                <p className="font-body-md text-on-surface-variant italic">Lead: Dr. Aris (Ortho)</p>
              </div>
            </div>
            <div className="bg-surface-container-low p-md rounded-lg flex items-start gap-md">
              <Icon name="info" className="text-secondary" />
              <p className="font-body-md">
                Patient reports higher pain levels in evening. Advised modification of pre-op stretching routine.
              </p>
            </div>
          </div>

          {/* Recovery roadmap */}
          <div className="lg:col-span-12 glass-card p-lg rounded-xl shadow-md">
            <h3 className="text-headline-md text-on-surface mb-lg">Recovery Roadmap &amp; Status</h3>
            <div className="relative flex flex-col md:flex-row justify-between gap-xl">
              <div className="hidden md:block absolute top-4 left-0 w-full h-1 bg-surface-container-highest z-0" />
              <RoadmapStep icon="check" nodeClass="bg-secondary text-on-secondary" title="Imaging" status="Pending Approval" statusClass="text-secondary" extra="Auth ID: #REQ-901" />
              <RoadmapStep icon="schedule" nodeClass="bg-error-container text-error border-2 border-error" title="Physical Therapy" status="Haven't scheduled yet" statusClass="text-error" action="Re-send Referral" />
              <RoadmapStep icon="medical_services" nodeClass="bg-surface-container-highest text-on-surface-variant shadow-inner" title="Clearances" status="Cardiology / Labs" statusClass="text-on-surface-variant" dim />
              <RoadmapStep icon="event_available" nodeClass="bg-surface-container-highest text-on-surface-variant shadow-inner" title="Pre-Op Call" status="Unassigned" statusClass="text-on-surface-variant" dim />
            </div>
          </div>

          {/* Admin tasks */}
          <div className="lg:col-span-6 glass-card p-lg rounded-xl shadow-md">
            <div className="flex justify-between items-center mb-md">
              <h3 className="text-headline-md text-on-surface">Admin Tasks</h3>
              <span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-label-sm font-bold">3 Actionable</span>
            </div>
            <div className="space-y-sm">
              {ADMIN_TASKS.map((t) => (
                <div key={t.title} className="flex items-center gap-md p-md bg-white border border-outline-variant/30 rounded-lg hover:border-primary transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon name={t.icon} />
                  </div>
                  <div className="flex-1">
                    <p className="text-label-md">{t.title}</p>
                    <p className="text-label-sm text-on-surface-variant">{t.sub}</p>
                  </div>
                  <Icon name="chevron_right" className="text-outline-variant" />
                </div>
              ))}
            </div>
          </div>

          {/* Vitals & mood */}
          <div className="lg:col-span-6 glass-card p-lg rounded-xl shadow-md">
            <h3 className="text-headline-md text-on-surface mb-md">Patient Vitals &amp; Mood</h3>
            <div className="h-40 w-full bg-surface-container-low rounded-lg relative overflow-hidden flex items-end px-4 py-2 gap-1">
              {VITALS.map((bar, i) => (
                <div
                  key={i}
                  className={`w-full ${bar.tone === "error" ? "bg-error/20" : "bg-secondary/20"} rounded-t-sm relative group`}
                  style={{ height: `${bar.base}%` }}
                >
                  <div
                    className={`absolute bottom-0 left-0 w-full ${bar.tone === "error" ? "bg-error" : "bg-secondary"} rounded-t-sm transition-all`}
                    style={{ height: `${bar.fill}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-sm text-label-sm text-on-surface-variant">
              {DAYS.map((d) => (
                <span key={d} className={d === "Today" ? "text-error font-bold" : ""}>{d}</span>
              ))}
            </div>
            <p className="mt-md font-body-md italic text-on-surface-variant">
              &quot;Pain spiked post-evening walk. Mobility stable.&quot;
            </p>
          </div>
        </div>
      </main>

      <ClinicianNav />
    </div>
  );
}

function RoadmapStep({
  icon,
  nodeClass,
  title,
  status,
  statusClass,
  extra,
  action,
  dim,
}: {
  icon: string;
  nodeClass: string;
  title: string;
  status: string;
  statusClass: string;
  extra?: string;
  action?: string;
  dim?: boolean;
}) {
  return (
    <div className={`relative z-10 flex md:flex-col items-center md:items-start gap-md md:w-1/4 ${dim ? "opacity-40" : ""}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md shrink-0 ${nodeClass}`}>
        <Icon name={icon} size={18} />
      </div>
      <div className="flex flex-col">
        <h4 className="text-label-md font-bold">{title}</h4>
        <p className={`text-label-sm ${statusClass}`}>{status}</p>
        {extra && <p className="text-on-surface-variant text-label-sm mt-xs">{extra}</p>}
        {action && <button className="text-primary text-label-sm underline text-left mt-xs">{action}</button>}
      </div>
    </div>
  );
}

const CLINICIAN_NAV = [
  { icon: "groups", label: "Patients", active: true },
  { icon: "checklist", label: "Tasks", active: false },
  { icon: "notification_important", label: "Alerts", active: false },
  { icon: "settings", label: "Settings", active: false },
];

function ClinicianNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container-lowest shadow-[0_-4px_24px_0_rgba(29,89,193,0.06)] md:max-w-md md:left-1/2 md:-translate-x-1/2 md:mb-4 md:rounded-full md:px-8">
      {CLINICIAN_NAV.map((item) => (
        <Link
          key={item.label}
          href="/clinician"
          className={
            item.active
              ? "flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-5 py-1 active:scale-90 transition-transform duration-200"
              : "flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary active:scale-90 transition-transform duration-200"
          }
        >
          <Icon name={item.icon} fill={item.active} />
          <span className="text-label-sm">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

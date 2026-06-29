import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import { IMAGES } from "@/lib/assets";

export default function PathwayPage() {
  return (
    <div className="pb-32">
      <TopBar avatar={IMAGES.patientMature} avatarAlt="Portrait of patient" sticky />

      <main className="max-w-max-width-content mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        {/* Hero header */}
        <div className="mb-xl">
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-xs">Active Care Pathway</h2>
          <p className="font-body-md text-on-surface-variant max-w-2xl">
            Your personalized roadmap to recovery. Follow each step to ensure the best outcome for your knee health.
          </p>
        </div>

        {/* Progress overview bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-xl">
          <div className="md:col-span-2 bg-surface-container-lowest p-lg rounded-xl soft-shadow border border-outline-variant/30 flex flex-col justify-between">
            <div>
              <h3 className="text-label-md text-on-surface-variant mb-sm uppercase tracking-wider">Overall Progress</h3>
              <div className="flex items-end gap-sm mb-md">
                <span className="text-display-lg text-primary">25%</span>
                <span className="font-body-md text-on-surface-variant pb-2">Completed</span>
              </div>
            </div>
            <div className="w-full bg-surface-container rounded-full h-3 overflow-hidden">
              <div className="bg-secondary h-full rounded-full w-1/4" />
            </div>
          </div>
          <div className="bg-primary text-on-primary p-lg rounded-xl soft-shadow flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <Icon name="event_repeat" fill size={36} className="mb-sm" />
            <p className="text-label-md opacity-80">Next Critical Date</p>
            <p className="text-headline-md font-bold mt-1">Oct 24, 2023</p>
          </div>
        </div>

        {/* Milestone timeline */}
        <section className="relative space-y-md">
          <div className="care-path-line" />

          {/* Milestone 1: Approved */}
          <Milestone
            icon="check_circle"
            iconFill
            nodeClass="bg-secondary text-on-secondary"
            cardClass="border border-outline-variant/30 group-hover:border-secondary/50"
            title="Diagnostic Imaging"
            subtitle="Knee X-Ray"
            status={
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-on-secondary-container mr-2" />
                Approved
              </span>
            }
            why="Clear imaging allows your care team to see the exact structure of your knee joint, ruling out fractures or severe bone misalignment before starting treatment."
            whyTone="primary"
          >
            <div className="flex justify-end">
              <button className="flex items-center gap-xs text-label-md text-primary hover:underline">
                View Results <Icon name="arrow_forward" size={14} />
              </button>
            </div>
          </Milestone>

          {/* Milestone 2: In Progress */}
          <Milestone
            icon="medication"
            nodeClass="bg-primary text-on-primary animate-pulse"
            cardClass="border-2 border-primary/20 shadow-primary/10"
            title="Medication"
            subtitle="Anti-inflammatory course"
            status={
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-on-primary-container mr-2 animate-ping" />
                In Progress
              </span>
            }
            why="Reducing inflammation is key to lowering your pain levels. This makes it easier for you to perform the physical therapy exercises needed for long-term recovery."
            whyTone="primary"
            whyBorder
          >
            <div className="flex items-center gap-md">
              <div className="flex-1 h-1 bg-surface-container rounded-full overflow-hidden">
                <div className="bg-primary h-full w-2/3" />
              </div>
              <span className="text-label-sm text-on-surface-variant">Day 4 of 10</span>
            </div>
          </Milestone>

          {/* Milestone 3: Action Required */}
          <Milestone
            icon="calendar_month"
            nodeClass="bg-error text-on-error"
            cardClass="border border-error/30"
            title="Physical Therapy"
            subtitle="10 sessions total"
            status={
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-error-container text-on-error-container text-label-sm">
                <Icon name="warning" size={12} className="mr-1" />
                Action Required
              </span>
            }
            why="Exercise is the most effective medicine for knee stability. These sessions will teach you the specific movements needed to rebuild muscle strength safely."
            whyTone="error"
          >
            <button className="w-full bg-primary text-on-primary py-3 rounded-lg text-label-md flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors active:scale-95 duration-150">
              <Icon name="schedule" size={16} />
              Schedule Initial Session
            </button>
          </Milestone>

          {/* Milestone 4: Pending */}
          <Milestone
            pending
            icon="stethoscope"
            nodeClass="bg-surface-container-highest text-on-surface-variant"
            cardClass="border border-outline-variant/30"
            title="Follow-up Visit"
            subtitle="Evaluation in 4 weeks"
            status={
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-label-sm">
                <Icon name="lock" size={12} className="mr-1" />
                Pending
              </span>
            }
            why="A final check-in ensures that your treatment plan has worked and that you are ready to return to full activities without risk of re-injury."
            whyTone="muted"
          />
        </section>

        <div className="h-16" />
      </main>

      <BottomNav active="pathway" />
    </div>
  );
}

type MilestoneProps = {
  icon: string;
  iconFill?: boolean;
  nodeClass: string;
  cardClass: string;
  title: string;
  subtitle: string;
  status: React.ReactNode;
  why: string;
  whyTone: "primary" | "error" | "muted";
  whyBorder?: boolean;
  pending?: boolean;
  children?: React.ReactNode;
};

function Milestone({
  icon,
  iconFill,
  nodeClass,
  cardClass,
  title,
  subtitle,
  status,
  why,
  whyTone,
  whyBorder,
  pending,
  children,
}: MilestoneProps) {
  const whyBox =
    whyTone === "error"
      ? "bg-error-container/20 border border-error/10"
      : whyBorder
      ? "bg-surface-container-low border-l-4 border-primary"
      : "bg-surface-container-low";
  const whyLabel =
    whyTone === "error" ? "text-error" : whyTone === "muted" ? "text-on-surface-variant" : "text-primary";

  return (
    <div className={`relative pl-12 md:pl-20 group ${pending ? "opacity-70 grayscale-[0.5]" : ""}`}>
      <div className="absolute left-0 top-1 w-10 h-10 md:w-16 md:h-16 flex items-center justify-center">
        <div
          className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center z-10 soft-shadow ring-4 ring-surface ${nodeClass}`}
        >
          <Icon name={icon} fill={iconFill} className="text-lg" />
        </div>
      </div>
      <div className={`bg-surface-container-lowest p-md md:p-lg rounded-xl soft-shadow transition-colors ${cardClass}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-sm mb-md">
          <div>
            <h4 className="text-headline-md text-on-surface">{title}</h4>
            <p className="text-label-md text-on-surface-variant">{subtitle}</p>
          </div>
          {status}
        </div>
        <div className={`p-md rounded-lg mb-md ${whyBox}`}>
          <p className={`text-label-md mb-1 flex items-center gap-2 ${whyLabel}`}>
            <Icon name="info" size={14} />
            Why this matters
          </p>
          <p className="font-body-md text-on-surface-variant">{why}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

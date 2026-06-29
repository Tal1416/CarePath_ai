# CarePath AI — Dynamic Care Pathways

A calm, human-centric care companion built from the **CarePath Adaptive System** ("Soft Medical")
design. It guides patients and clinical teams through adaptive recovery pathways with a layered,
accessible interface.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**, faithfully implementing the
design's color tokens, Public Sans typography, soft-radius geometry, and ambient blue-tinted shadows.

## Screens

| Route | Screen | Notes |
| --- | --- | --- |
| `/` | **Patient Home Dashboard** | Pathway progress ring, "when to call doctor" warnings, interactive Today's Tasks, care-team support banner |
| `/pathway` | **Active Care Pathway** | Stepped milestone timeline (Approved / In Progress / Action Required / Pending) with "why this matters" rationale |
| `/team` | **Care Team Collaboration** | Active care team, barrier alert, live collaboration chat with a send-message interaction |
| `/clinician` | **Clinician Overview** | Patient case header, priority alerts, orthopedic summary, recovery roadmap, admin tasks, vitals & mood chart |
| `/profile` | **Profile** | Patient account settings + entry point to the clinician view |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure

```
app/
  layout.tsx          # fonts (Public Sans + Material Symbols), global shell
  globals.css         # design tokens: ambient shadows, glass panels, timeline, scrollbars
  page.tsx            # patient home dashboard
  pathway/page.tsx    # active care pathway
  team/page.tsx       # care team collaboration
  clinician/page.tsx  # clinician overview
  profile/page.tsx    # profile
components/
  TopBar.tsx          # shared app bar
  BottomNav.tsx       # patient bottom navigation
  Icon.tsx            # Material Symbols helper (fill / weight / size)
  TodaysTasks.tsx     # interactive task checklist (client)
  CollabChat.tsx      # live collaboration chat (client)
lib/
  assets.ts           # design portrait image URLs
tailwind.config.ts    # full CarePath color / type / spacing scale
```

## Design system

The Tailwind theme in `tailwind.config.ts` mirrors the design's Material-style token set
(`primary` deep trust blue, `secondary` calming teal, surface-container tiers, error palette),
the Public Sans type ramp (`display-lg` → `label-sm`), and the 4px/8px spacing rhythm.
Original design source: `stitch_carepath_ai_dynamic_care_pathways` (Stitch export).

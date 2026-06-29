"use client";

import { useRef, useState } from "react";
import Icon from "./Icon";
import { IMAGES } from "@/lib/assets";

type Message =
  | { kind: "them"; avatar: string; text: string; meta: string }
  | { kind: "me"; text: string; meta: string };

const INITIAL: Message[] = [
  {
    kind: "them",
    avatar: IMAGES.physicianAvatar,
    text: "Has anyone heard from Sarah Jenkins regarding her PT intake? She missed the 9 AM window.",
    meta: "Dr. Aris (Physician) • 09:12 AM",
  },
  {
    kind: "me",
    text: "I just spoke with her. She confirmed she doesn't have a reliable way to get to the clinic since her car broke down last week.",
    meta: "Sarah Miller (Secretary) • 09:25 AM",
  },
  {
    kind: "them",
    avatar: IMAGES.ptAvatar,
    text: "Thanks Sarah. I'll flag this as a clinical barrier. Dr. Aris, can you approve the voucher so we can proceed with Wednesday's session?",
    meta: "Dr. Chen (PT) • 09:30 AM",
  },
];

const QUICK_ACTIONS = [
  { icon: "add_task", label: "Attach Status Update" },
  { icon: "attachment", label: "Lab Results" },
  { icon: "medication", label: "Refill Request" },
];

export default function CollabChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { kind: "me", text, meta: "You • Just now" }]);
    setDraft("");
    // Reveal the just-sent message.
    requestAnimationFrame(() =>
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
    );
  };

  return (
    <article className="md:col-span-8 flex flex-col h-[618px] glass-panel rounded-xl shadow-lg overflow-hidden border border-surface-container-highest">
      {/* Header */}
      <div className="px-lg py-md bg-surface-container-low flex justify-between items-center border-b border-outline-variant/30">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
          <h2 className="text-label-md text-primary">Live Collaboration</h2>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
            <Icon name="search" />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
            <Icon name="more_vert" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-lg custom-scrollbar space-y-lg chat-gradient">
        {messages.slice(0, 2).map((m, i) => (
          <Bubble key={i} message={m} />
        ))}

        {/* Task status update card */}
        <div className="flex justify-center my-lg">
          <div className="bg-white border-2 border-dashed border-secondary-container rounded-xl p-lg max-w-sm w-full shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-md">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <Icon name="assignment" fill />
              </div>
              <div className="flex-1">
                <h4 className="text-label-md text-on-surface">Task Status Update</h4>
                <p className="text-xs text-on-surface-variant">Barrier: Transport</p>
              </div>
              <span className="bg-secondary-container/30 text-secondary text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                New
              </span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-lg mb-md">
              <p className="text-sm text-on-surface italic">
                &quot;Requesting medical transport voucher for Monday/Wednesday PT sessions.&quot;
              </p>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border-2 border-white bg-primary-fixed" />
                <div className="w-6 h-6 rounded-full border-2 border-white bg-secondary-fixed" />
              </div>
              <button className="text-primary text-label-sm flex items-center gap-1 hover:underline">
                View Full Task <Icon name="arrow_forward" size={14} />
              </button>
            </div>
          </div>
        </div>

        {messages.slice(2).map((m, i) => (
          <Bubble key={`rest-${i}`} message={m} />
        ))}
      </div>

      {/* Input */}
      <div className="p-md bg-white border-t border-outline-variant/30">
        <div className="flex flex-col gap-sm">
          <div className="flex gap-2 mb-2 overflow-x-auto pb-1 no-scrollbar">
            {QUICK_ACTIONS.map((a) => (
              <button
                key={a.label}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-full border border-outline-variant text-on-surface-variant text-xs whitespace-nowrap hover:bg-primary-fixed transition-colors"
              >
                <Icon name={a.icon} size={16} />
                {a.label}
              </button>
            ))}
          </div>
          <div className="relative flex items-center">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-md py-sm pr-12 text-sm resize-none custom-scrollbar min-h-[48px] max-h-32 transition-all outline-none"
              placeholder="Message care team..."
              rows={1}
            />
            <button
              onClick={send}
              aria-label="Send message"
              className="absolute right-2 p-2 bg-primary text-on-primary rounded-lg active:scale-95 transition-transform"
            >
              <Icon name="send" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Bubble({ message }: { message: Message }) {
  if (message.kind === "me") {
    return (
      <div className="flex items-start gap-3 max-w-[85%] ml-auto flex-row-reverse">
        <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center flex-shrink-0">
          <Icon name="person" size={16} className="text-on-tertiary-fixed" />
        </div>
        <div className="flex flex-col gap-1 items-end">
          <div className="bg-primary text-on-primary p-md rounded-2xl rounded-tr-none shadow-md">
            <p className="text-sm">{message.text}</p>
          </div>
          <span className="text-[10px] text-on-surface-variant px-1">{message.meta}</span>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3 max-w-[85%]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="w-8 h-8 rounded-full flex-shrink-0 object-cover" alt="Care team member" src={message.avatar} />
      <div className="flex flex-col gap-1">
        <div className="bg-surface-container-high p-md rounded-2xl rounded-tl-none">
          <p className="text-sm">{message.text}</p>
        </div>
        <span className="text-[10px] text-on-surface-variant px-1">{message.meta}</span>
      </div>
    </div>
  );
}

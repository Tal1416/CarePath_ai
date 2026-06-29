"use client";

import { useState } from "react";
import Icon from "./Icon";

type Task = {
  id: string;
  label: string;
  meta: string;
  metaTone?: "primary" | "muted";
  icon: string;
  done: boolean;
};

const INITIAL: Task[] = [
  { id: "ibuprofen", label: "Take Ibuprofen (400mg)", meta: "Completed at 8:00 AM", icon: "check", done: true },
  { id: "pt-session", label: "Home PT Session (15 min)", meta: "Pending • Due by 12:00 PM", metaTone: "primary", icon: "check", done: false },
  { id: "schedule-pt", label: "Schedule PT Appointment", meta: "High Priority", icon: "calendar_today", done: false },
];

export default function TodaysTasks() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL);
  const completed = tasks.filter((t) => t.done).length;

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div className="md:col-span-12">
      <div className="flex justify-between items-end mb-md">
        <h3 className="font-headline-md text-headline-md">Today&apos;s Tasks</h3>
        <span className="font-label-md text-label-md text-on-surface-variant">
          {completed} of {tasks.length} Complete
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`bg-white soft-card rounded-xl p-md flex items-center gap-md ${
              task.done ? "opacity-60" : ""
            }`}
          >
            <button
              onClick={() => toggle(task.id)}
              aria-pressed={task.done}
              aria-label={task.done ? `Mark ${task.label} incomplete` : `Mark ${task.label} complete`}
              className={
                task.done
                  ? "w-10 h-10 shrink-0 rounded-full bg-secondary text-white flex items-center justify-center"
                  : "w-10 h-10 shrink-0 rounded-full border-2 border-outline-variant hover:border-primary transition-colors flex items-center justify-center text-transparent hover:text-primary/50"
              }
            >
              <Icon name={task.icon} fill={task.done} weight={task.done ? 700 : 400} />
            </button>
            <div className="flex-grow">
              <p className={`font-label-md text-label-md ${task.done ? "line-through" : ""}`}>{task.label}</p>
              <p
                className={`font-label-sm text-label-sm ${
                  task.metaTone === "primary" && !task.done ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {task.meta}
              </p>
            </div>
            {!task.done && <Icon name="chevron_right" className="text-on-surface-variant" />}
          </div>
        ))}
      </div>
    </div>
  );
}

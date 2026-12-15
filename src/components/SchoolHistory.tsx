import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const notes = {
  "middle school": "I tinkered with Roblox Studios and worked through Codecademy lessons.",
  "high school": "I put what I learned in programming classes to work in small personal projects.",
  UCI: "I built web apps, competed in hackathons, studied reinforcement learning, and interned on IBM's Zowe Explorer team.",
};

type Stage = keyof typeof notes;

export function SchoolHistory() {
  const [pinned, setPinned] = useState<Stage | null>(null);
  const [preview, setPreview] = useState<Stage | null>(null);

  function note(stage: Stage) {
    return (
      <Tooltip
        open={(pinned ?? preview) === stage}
        onOpenChange={open => setPreview(open ? stage : null)}
      >
        <TooltipTrigger asChild>
          <button
            className="school-note"
            aria-pressed={pinned === stage}
            onClick={() => {
              setPreview(null);
              setPinned(pinned === stage ? null : stage);
            }}
            onBlur={() => setPinned(null)}
          >
            {stage}
          </button>
        </TooltipTrigger>
        <TooltipContent
          sideOffset={7}
          collisionPadding={12}
          onEscapeKeyDown={() => setPinned(null)}
          onPointerDownOutside={() => setPinned(null)}
          className="max-w-64 text-sm leading-relaxed"
        >
          {notes[stage]}
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <>
      I started coding in {note("middle school")}, took programming classes in {note("high school")},
      and started building bigger projects with teammates at {note("UCI")}.
    </>
  );
}

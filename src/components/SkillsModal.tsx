import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { languages, frameworks, tools, other, skillImages } from "../data/skills";

const allSkills = [...languages, ...frameworks, ...tools, ...other];
const pacificDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

function currentLevel() {
  const [month, day, year] = pacificDate.format(new Date()).split("/").map(Number);
  const beforeBirthday = month < 4 || (month === 4 && day < 7);
  return 20 + year - 2026 - Number(beforeBirthday);
}

function PlayerLevel() {
  const [level, setLevel] = useState(currentLevel);
  useEffect(() => {
    let timer: number;
    function refresh() {
      setLevel(currentLevel());
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, 3600000 - Date.now() % 3600000);
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return <span className="player-level">LEVEL {level}</span>;
}

export default function SkillsModal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="panel-heading">
        Skills & technologies <span>+</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content className="skills-dialog" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Skills & technologies</Dialog.Title>
          <img src="/fav/04-pixel-avatar.png" alt="" className="player-avatar" />
          <PlayerLevel />
          <div className="skills-scroll" tabIndex={0} role="region" aria-label="Skills list">
            <ul>
              {allSkills.map(({ name }) => (
                <li key={name}>
                  <img src={skillImages[name]} alt="" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <Dialog.Close className="skills-close" aria-label="Close"><X /></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

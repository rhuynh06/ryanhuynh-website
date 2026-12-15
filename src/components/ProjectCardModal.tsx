import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import type { ProjectCardProps } from "./ProjectCard";

type ProjectCardModalProps = Pick<ProjectCardProps, "name" | "role" | "desc" | "imageUrl" | "websiteLink" | "githubUrl" | "inProgress">;

export function ProjectCardModal({
  inProgress,
  name,
  role,
  desc,
  imageUrl,
  websiteLink,
  githubUrl,
}: ProjectCardModalProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed z-40 inset-0 bg-black/50 backdrop-blur-sm" />

      <Dialog.Content className="portfolio-dialog max-w-3xl">
        <Dialog.Title className="dialog-heading">
          {name}
        </Dialog.Title>
        <Dialog.Description className="text-lg text-center text-[var(--muted)] mb-4">
          {role}{inProgress && " · In progress"}
        </Dialog.Description>

        <div className="mb-4">
          <img
            src={imageUrl}
            alt={`${name} screenshot`}
            className="w-full object-contain max-h-80 mx-auto"
          />
        </div>

        <p className="leading-relaxed mb-6 whitespace-pre-line">
          {desc}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {websiteLink && <a
            href={websiteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="dialog-action"
          >
            {websiteLink.includes("devpost.com") ? "Devpost" : "Live Site"} <FaExternalLinkAlt />
          </a>}

          {githubUrl && <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dialog-action secondary"
          >
            <FaGithub /> GitHub
          </a>}
        </div>

        <Dialog.Close
          className="absolute top-3 right-3 p-1 cursor-pointer"
          aria-label="Close"
        >
          <X />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

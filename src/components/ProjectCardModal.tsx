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

      <Dialog.Content
        className="fixed z-50 top-1/2 left-1/2 max-h-[90vh] w-[90vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-lg
          bg-white p-6 shadow-lg
          dark:bg-gray-900 dark:shadow-green-900"
      >
        <Dialog.Title className="px-6 text-2xl text-center font-bold text-gray-900 dark:text-green-400">
          {name}
        </Dialog.Title>
        <Dialog.Description className="text-lg text-center text-gray-700 dark:text-green-300 mb-4">
          {role}{inProgress && " · In progress"}
        </Dialog.Description>

        <div className="mb-4">
          <img
            src={imageUrl}
            alt={`${name} screenshot`}
            className="w-full object-contain max-h-80 mx-auto"
          />
        </div>

        <p className="text-gray-800 dark:text-green-200 mb-6 whitespace-pre-line">
          {desc}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {websiteLink && <a
            href={websiteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#266b68] px-4 py-2 text-white hover:bg-[#174845] transition"
          >
            {websiteLink.includes("devpost.com") ? "Devpost" : "Live Site"} <FaExternalLinkAlt />
          </a>}

          {githubUrl && <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-current px-4 py-2 text-[var(--teal)] hover:underline transition"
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

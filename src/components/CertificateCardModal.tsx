import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";

interface CertificatePreviewModalProps {
  title: string;
  link?: string;
  img: string;
}

export function CertificatePreviewModal({
  title,
  link,
  img,
}: CertificatePreviewModalProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />

      <Dialog.Content
        className="portfolio-dialog max-w-4xl" aria-describedby={undefined}
      >
        <Dialog.Title className="dialog-heading">
          {title}
        </Dialog.Title>

        <div className="mt-4 max-h-[70vh] overflow-auto">
          <img
            src={img}
            alt={title}
            className="w-full max-h-[70vh] object-contain mx-auto rounded"
          />
        </div>

        {link && (
          <div className="mt-6 flex justify-center">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="dialog-action"
            >
              View Full Certificate
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}

        <Dialog.Close
          className="absolute top-3 right-3 p-1 cursor-pointer text-lg"
          aria-label="Close"
        >
          <X />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

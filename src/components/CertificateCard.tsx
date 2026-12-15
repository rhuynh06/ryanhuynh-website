import * as Dialog from "@radix-ui/react-dialog";
import { CertificatePreviewModal } from "./CertificateCardModal";

export interface CertificateData {
  title: string;
  issuer: string;
  date: string;
  icon: string;
  status: "completed" | "in progress";
  link?: string;
  img: string;
}

const issuerGlow: Record<string, string> = {
  AWS: "from-amber-400 to-orange-600",
  Kaggle: "from-purple-400 to-purple-600",
  freeCodeCamp: "from-green-400 to-green-600",
  UCI: "from-blue-400 to-blue-600",
};

export function CertificateCard({ title, issuer, icon, status, date, img, link }: CertificateData) {
  const variant = issuer === "AWS" ? "aws" : issuer === "freeCodeCamp" ? "fcc" : null;
  const completed = status === "completed";
  return (
    <Dialog.Root>
      <div className="group relative w-full">
        <div
          aria-hidden="true"
          className={`absolute -inset-1 rounded-2xl bg-linear-to-r blur-lg transition-opacity
            hidden dark:block
            dark:opacity-20 dark:group-hover:opacity-40 dark:group-focus-within:opacity-40
            ${issuerGlow[issuer] ?? "from-gray-400 to-gray-600"}`}
        />
        <Dialog.Trigger className="certificate-card" disabled={!completed}>
          {variant ? (
            <>
              <img src={`/certificates/icons/${variant}-light.svg`} alt="" className="dark:hidden" />
              <img src={`/certificates/icons/${variant}-dark.svg`} alt="" className="hidden dark:block" />
            </>
          ) : <img src={icon} alt="" />}
          <span>
            <strong>{title}</strong>
            <small>{completed ? date : "In Progress"}</small>
          </span>
        </Dialog.Trigger>
      </div>
      {completed && <CertificatePreviewModal title={title} img={img} link={link} />}
    </Dialog.Root>
  );
}

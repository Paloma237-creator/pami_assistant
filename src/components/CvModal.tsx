import { useEffect } from "react";
import { Download, X } from "lucide-react";
import { PALOMA_PROFILE } from "../data/palomaProfile";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1912]/45 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[86vh] flex flex-col bg-[#FFFDF8] border border-[#8F6A23]/25 rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#8F6A23]/15 bg-[#FBF6EA]">
          <div className="min-w-0">
            <h2
              id="cv-modal-title"
              className="font-serif text-xl sm:text-2xl font-medium text-[#1E1912] truncate"
            >
              Curriculum Vitae — Paloma Fonkou
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PALOMA_PROFILE.cvPdfPath}
              download="CV_Paloma_FONKOU.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FFFDF8] bg-[#8F6A23] hover:bg-[#7A591B] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Télécharger</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aperçu du CV"
              className="p-2 text-[#625440] hover:text-[#1E1912] hover:bg-[#F5ECD7] rounded-lg transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F5ECD7]/40">
          <iframe
            src={PALOMA_PROFILE.cvPdfPath}
            title="Curriculum Vitae de Paloma Fonkou"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

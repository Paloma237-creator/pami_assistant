import { useState } from "react";
import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { CvModal } from "./components/CvModal";
import { VoiceConsole } from "./components/VoiceConsole";
import { PALOMA_PROFILE, SUPPORTED_LANGUAGES } from "./data/palomaProfile";

export default function App() {
  const [selectedLang, setSelectedLang] = useState("fr");
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col text-[#1E1912]">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF6EA]/90 backdrop-blur-md border-b border-[#8F6A23]/15">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-2xl font-medium tracking-tight text-[#1E1912] whitespace-nowrap shrink-0"
          >
            Pami
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#625440]"
          >
            <a
              href="#assistante"
              className="hover:text-[#1E1912] hover:underline underline-offset-4 decoration-[#8F6A23]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Assistante
            </a>
            <a
              href="#parcours"
              className="hover:text-[#1E1912] hover:underline underline-offset-4 decoration-[#8F6A23]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Parcours
            </a>
            <a
              href="#competences"
              className="hover:text-[#1E1912] hover:underline underline-offset-4 decoration-[#8F6A23]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Compétences
            </a>
            <a
              href="#contact"
              className="hover:text-[#1E1912] hover:underline underline-offset-4 decoration-[#8F6A23]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCvOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FFFDF8] bg-[#1E1912] hover:bg-[#342C20] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Voir le CV</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero & Interactive Voice Stage */}
        <section
          id="assistante"
          className="max-w-6xl mx-auto px-6 sm:px-10 pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Editorial Introduction */}
            <div className="lg:col-span-5 flex flex-col justify-between pt-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8F6A23]">
                <span>Assistante vocale de Paloma Fonkou</span>
                <span aria-hidden="true">·</span>
                <span>Voix féminine multilingue</span>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.06] font-normal tracking-tight text-[#1E1912] text-balance">
                L&apos;élégance d&apos;un échange B2B en sept langues.
              </h1>

              <p className="mt-6 text-base leading-relaxed text-[#625440] max-w-prose">
                Je suis <span className="text-[#1E1912] font-medium">Pami</span>,
                l&apos;assistante vocale de{" "}
                <span className="text-[#1E1912] font-medium">
                  {PALOMA_PROFILE.fullName}
                </span>
                . Posez-moi vos questions à l&apos;oral sur son parcours chez{" "}
                <span className="text-[#1E1912]">TD SYNNEX France</span>, son
                Master en Ingénierie d&apos;Affaires à l&apos;ESCE ou sa
                disponibilité en CDI.
              </p>

              {/* Quiet unboxed language & profile highlights */}
              <div className="mt-10 pt-8 border-t border-[#8F6A23]/15 space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#8F6A23]">
                    Maîtrise vocale de Pami
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1E1912]">
                    {SUPPORTED_LANGUAGES.map((l) => l.nativeName).join(" · ")}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#8F6A23]">
                    Profil représenté
                  </p>
                  <p className="mt-1.5 text-sm text-[#1E1912]">
                    {PALOMA_PROFILE.title}
                  </p>
                  <p className="mt-1 text-xs text-[#625440] tabular-nums">
                    {PALOMA_PROFILE.availability} · {PALOMA_PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Dominant Focal Anchor: Voice Console */}
            <div className="lg:col-span-7">
              <VoiceConsole
                selectedLang={selectedLang}
                onSelectLang={setSelectedLang}
              />
            </div>
          </div>
        </section>

        {/* Section 01: Parcours Professionnel */}
        <section
          id="parcours"
          className="border-t border-[#8F6A23]/15 bg-[#F5ECD7]/40"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#8F6A23]">
                  01. Parcours professionnel
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1E1912] text-balance">
                  Expériences en vente B2B et relation client
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#625440]">
                  {PALOMA_PROFILE.summary}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#8F6A23]/15">
                {PALOMA_PROFILE.experiences.map((exp) => (
                  <article
                    key={`${exp.company}-${exp.period}`}
                    className="py-6 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="font-serif text-2xl font-medium text-[#1E1912]">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-medium text-[#8F6A23] tabular-nums shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#625440]">
                      {exp.company}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#625440]">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1 h-1 rounded-full bg-[#8F6A23]/70 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Formation, Compétences & Recommandation */}
        <section id="competences" className="border-t border-[#8F6A23]/15">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-6 space-y-10">
                <div>
                  <p className="text-xs font-medium text-[#8F6A23]">
                    02. Formation académique
                  </p>
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1E1912]">
                    Ingénierie d&apos;Affaires &amp; Management
                  </h2>
                </div>

                <div className="divide-y divide-[#8F6A23]/15">
                  {PALOMA_PROFILE.education.map((edu) => (
                    <div
                      key={`${edu.degree}-${edu.period}`}
                      className="py-5 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h3 className="font-serif text-xl font-medium text-[#1E1912]">
                          {edu.degree}
                        </h3>
                        <span className="text-xs text-[#8F6A23] tabular-nums shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#625440]">{edu.school}</p>
                    </div>
                  ))}
                </div>

                {/* Recommendation */}
                <div className="pt-8 border-t border-[#8F6A23]/15">
                  <p className="text-xs font-medium text-[#8F6A23]">
                    Recommandation
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium text-[#1E1912]">
                    {PALOMA_PROFILE.recommendation.name}
                  </p>
                  <p className="mt-0.5 text-sm text-[#625440]">
                    {PALOMA_PROFILE.recommendation.role}
                  </p>
                  <a
                    href={`mailto:${PALOMA_PROFILE.recommendation.email}`}
                    className="mt-1.5 inline-block text-xs text-[#8F6A23] hover:underline underline-offset-4"
                  >
                    {PALOMA_PROFILE.recommendation.email}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-[#8F6A23]/15 space-y-10">
                <div>
                  <p className="text-xs font-medium text-[#8F6A23]">
                    03. Savoir-faire &amp; Outils
                  </p>
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1E1912]">
                    Compétences commerciales
                  </h2>
                </div>

                <div>
                  <h3 className="text-xs font-medium text-[#625440]">
                    Expertises métier
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#1E1912]">
                    {PALOMA_PROFILE.skills.map((skill) => (
                      <li key={skill} className="leading-snug">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#8F6A23]/15">
                  <h3 className="text-xs font-medium text-[#625440]">
                    Environnement logiciel
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1E1912]">
                    {PALOMA_PROFILE.tools.join(" · ")}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#8F6A23]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-medium text-[#625440]">
                      Langues de Paloma
                    </h3>
                    <p className="mt-2 text-sm text-[#1E1912]">
                      {PALOMA_PROFILE.palomaLanguages}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-[#625440]">
                      Centres d&apos;intérêt
                    </h3>
                    <p className="mt-2 text-sm text-[#1E1912]">
                      {PALOMA_PROFILE.interests}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Contact & CV */}
        <section
          id="contact"
          className="border-t border-[#8F6A23]/15 bg-[#F5ECD7]/50"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="text-xs font-medium text-[#8F6A23]">
                04. Coordonnées directes
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1E1912]">
                Entrer en relation avec Paloma
              </h2>
              <p className="mt-3 text-sm text-[#625440]">
                {PALOMA_PROFILE.location} · {PALOMA_PROFILE.availability}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PALOMA_PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1E1912] bg-[#FFFDF8] border border-[#8F6A23]/25 hover:border-[#8F6A23] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-3.5 h-3.5 text-[#8F6A23]" aria-hidden="true" />
                <span>{PALOMA_PROFILE.email}</span>
              </a>
              <a
                href="tel:+33763387724"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1E1912] bg-[#FFFDF8] border border-[#8F6A23]/25 hover:border-[#8F6A23] rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-[#8F6A23]" aria-hidden="true" />
                <span>{PALOMA_PROFILE.phone}</span>
              </a>
              <a
                href={PALOMA_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#FFFDF8] bg-[#8F6A23] hover:bg-[#76561A] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#8F6A23]/15 bg-[#FBF6EA]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#625440]">
          <span>
            Pami — Assistante vocale de {PALOMA_PROFILE.fullName}
          </span>
          <button
            type="button"
            onClick={() => setIsCvOpen(true)}
            className="hover:text-[#1E1912] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            Consulter le CV original (PDF)
          </button>
        </div>
      </footer>

      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}

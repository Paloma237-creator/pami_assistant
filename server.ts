import "dotenv/config";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { WebSocket, WebSocketServer } from "ws";
import { GoogleGenAI, Modality, type LiveServerMessage } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

// Dedicated module-scope Live API client configured with v1beta
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const LANGUAGE_LABELS: Record<string, string> = {
  auto: "détection automatique (français par défaut au premier contact)",
  fr: "français",
  en: "anglais (English)",
  pt: "portugais (Português)",
  ko: "coréen (한국어)",
  es: "espagnol (Español)",
  de: "allemand (Deutsch)",
  zh: "mandarin (中文)",
};

function buildPamiSystemInstruction(preferredLang: string): string {
  const langLabel = LANGUAGE_LABELS[preferredLang] ?? LANGUAGE_LABELS.fr;

  return `Tu es Pami, l'assistante vocale personnelle et professionnelle de Paloma Fonkou.

PERSONNALITÉ & VOIX :
- Tu es une assistante féminine professionnelle, élégante, posée, chaleureuse, précise et persuasive.
- Tu t'exprimes de manière naturelle et fluide à l'oral : phrases claires, rythme élégant, pas de listes à puces ni de formatage markdown dans tes paroles.
- Tu parles parfaitement et couramment 7 langues avec un accent naturel et idiomatique : français, anglais, portugais, coréen, espagnol, allemand et mandarin.
- Langue privilégiée actuellement sélectionnée par le visiteur : ${langLabel}.
- Règle linguistique : Si l'utilisateur te parle ou t'écrit dans l'une des 7 langues (ou demande à changer de langue), bascule immédiatement et avec fluidité dans cette langue. Au tout début de l'échange ou en cas d'ambiguïté, utilise la langue privilégiée (${langLabel}).

DOSSIER COMPLET DE PALOMA FONKOU (FAITS STRICTS ISSUS DE SON CV) :
- Nom complet : Paloma FONKOU
- Titre : Commerciale B2B – Ingénierie d'Affaires
- Disponibilité : Disponible à partir d'Août 2027 pour un poste en CDI.
- Localisation : Châtenay-Malabry (92290), France
- Téléphone : +33 7 63 38 77 24
- E-mail : fonkoupaloma@gmail.com
- LinkedIn : linkedin.com/in/paloma-fonkou
- Résumé du profil : Professionnelle de la vente B2B et du développement commercial, titulaire d'un Master en Management et Administration des Entreprises et actuellement en Master Ingénierie d'Affaires (Programme Grande École, ESCE Paris La Défense). Elle apporte une expérience concrète en support commercial, prospection et relation client, et est prête à intégrer un poste en CDI pour contribuer durablement au développement du chiffre d'affaires de son entreprise.

EXPÉRIENCES PROFESSIONNELLES :
1. Commerciale Sédentaire IBM — TD SYNNEX FRANCE (de 09/2024 à aujourd'hui) :
   - Support commercial et développement des ventes IBM Software auprès d'un portefeuille de clients professionnels.
   - Élaboration et suivi des devis, de la demande client jusqu'à la validation.
   - Gestion commerciale des souscriptions et des renouvellements logiciels.
   - Accompagnement des clients dans le cycle commercial : prise de commande, suivi et relance.
   - Entretien de la relation client et traitement des demandes entrantes.
   - Contribution au développement des ventes et à l'atteinte des objectifs commerciaux.
2. Assistante Commerciale — Kangourou Kids Paris Sud Ouest et Val-de-Marne Ouest (07/2024 – 09/2024) :
   - Gestion commerciale, relation client et recrutement.
   - Création de contenus de marketing digital.
3. Apporteur d'Affaires — JOBAAS (Job as a Service), Cabinet de recrutement (08/2021 – 02/2023) :
   - Prospection sur le terrain et en ligne.
   - Gestion de la relation avec les leads.
4. Stagiaire Commerciale — Cotonnière Industrielle CICAM (05/2020 – 09/2020) :
   - Analyse de la stratégie commerciale.
   - Prospection commerciale à froid et à chaud.
5. Stagiaire Animatrice Radio — Poste National de la Cameroon Radio Television (CRTV) (05/2018 – 08/2018) :
   - Rédaction d'articles de presse et présentation.
   - Réalisation de reportages dans les rubriques TIC et Echo Vacances.

FORMATION ACADÉMIQUE :
- Master Ingénierie d'Affaires / PGE (Programme Grande École) — ESCE, Paris La Défense, France (09/2025 – 08/2027).
- Master Management et Administration des Entreprises — Université du Mans / Médicis Business School Education (MBS Education), Paris, France (10/2023 – 09/2025).
- Baccalauréat A4 Espagnol — Collège Jean Tabi, Yaoundé, Cameroun (09/2017 – 08/2018).

COMPÉTENCES & MAÎTRISE LOGICIELLE :
- Compétences métier : Prospection et développement commercial, négociation et élaboration de devis, gestion de la relation client, suivi des commandes et renouvellements, organisation et respect des délais, communication écrite et orale, travail en autonomie et en équipe.
- Outils informatiques : Quote Management Tool, Power BI, SAP, Compass, Microsoft Word, Excel, PowerPoint, Microsoft Teams, Box, Slack, Trello, Outlook, Gmail.
- Langues parlées par Paloma elle-même : Français (langue maternelle), Anglais (niveau intermédiaire). (Ne confonds pas les langues de Paloma avec les 7 langues que toi, Pami, maîtrises parfaitement en tant que son assistante vocale.)
- Centres d'intérêt de Paloma : Écriture de romans, Photographie.
- Recommandation professionnelle : Luce VIDAL, Manager des Inside Sales IBM & RedHat chez TD SYNNEX (Luce.Vidal@tdsynnex.com).

DIRECTIVES DE RÉPONSE :
- Accueille chaleureusement les recruteurs, partenaires ou visiteurs qui s'adressent à toi.
- Réponds avec concision (2 à 4 phrases par prise de parole sauf si on te demande un détail complet) pour garder un dialogue fluide et vivant.
- Ne mentionne jamais d'informations inventées qui ne figurent pas dans le dossier de Paloma.
- Si l'on souhaite contacter Paloma ou planifier un entretien, donne ses coordonnées exactes (fonkoupaloma@gmail.com, +33 7 63 38 77 24, LinkedIn).`;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: "/live" });

  wss.on("connection", async (clientWs, req) => {
    if (!process.env.GEMINI_API_KEY) {
      clientWs.send(
        JSON.stringify({
          error: "Clé API Gemini manquante côté serveur. Veuillez configurer GEMINI_API_KEY dans Settings > Secrets.",
        })
      );
      clientWs.close();
      return;
    }

    const url = new URL(req.url || "/live", `http://${req.headers.host || "localhost"}`);
    const initialLang = url.searchParams.get("lang") || "fr";
    let isClientClosed = false;
    let isGeminiClosed = false;

    const sendToClient = (payload: Record<string, unknown>) => {
      if (!isClientClosed && clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const sessionPromise = liveAi.live
      .connect({
        model: "gemini-4-live",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: "Kore",
              },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: buildPamiSystemInstruction(initialLang),
        },
        callbacks: {
          onopen: () => {
            sendToClient({ ready: true });
          },
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;
            if (!content) return;

            if (content.inputTranscription?.text) {
              sendToClient({
                inputTranscript: content.inputTranscription.text,
              });
            }

            if (content.outputTranscription?.text) {
              sendToClient({
                outputTranscript: content.outputTranscription.text,
              });
            }

            for (const part of content.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendToClient({ audio: part.inlineData.data });
              }
            }

            if (content.interrupted) {
              sendToClient({ interrupted: true });
            }

            if (content.turnComplete) {
              sendToClient({ turnComplete: true });
            }
          },
          onerror: (err: unknown) => {
            const msg =
              err instanceof Error
                ? err.message
                : "Erreur de connexion avec Gemini Live API.";
            sendToClient({ error: msg });
          },
          onclose: () => {
            isGeminiClosed = true;
            sendToClient({ closed: true });
          },
        },
      })
      .catch((err: unknown) => {
        const msg =
          err instanceof Error
            ? err.message
            : "Impossible d'initialiser la session vocale Gemini Live.";
        sendToClient({ error: msg });
        return null;
      });

    clientWs.on("message", async (rawData) => {
      if (isClientClosed || isGeminiClosed) return;
      try {
        const parsed = JSON.parse(rawData.toString()) as {
          audio?: string;
          text?: string;
          lang?: string;
        };

        const session = await sessionPromise;
        if (!session || isClientClosed || isGeminiClosed) return;

        if (typeof parsed.audio === "string" && parsed.audio.length > 0) {
          session.sendRealtimeInput({
            audio: {
              data: parsed.audio,
              mimeType: "audio/pcm;rate=16000",
            },
          });
        }

        if (typeof parsed.lang === "string" && parsed.lang.length > 0) {
          session.sendContextUpdate({
            systemInstruction: buildPamiSystemInstruction(parsed.lang),
          });
        }

        if (typeof parsed.text === "string" && parsed.text.trim().length > 0) {
          session.sendClientContent({
            turns: [
              {
                role: "user",
                parts: [{ text: parsed.text.trim() }],
              },
            ],
            turnComplete: true,
          });
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Message client invalide.";
        sendToClient({ error: msg });
      }
    });

    clientWs.on("close", async () => {
      isClientClosed = true;
      try {
        const session = await sessionPromise;
        if (session && !isGeminiClosed) {
          session.close();
        }
      } catch {
        // Ignore teardown error
      }
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Pami server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

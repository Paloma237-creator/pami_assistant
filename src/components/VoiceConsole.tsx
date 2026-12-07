import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Mic, MicOff, PhoneOff, Send, Volume2 } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "../data/palomaProfile";
import {
  downsampleFloat32To16kPcmBase64,
  PcmPlaybackQueue,
} from "../utils/audio";

type SessionPhase = "idle" | "connecting" | "active";

interface TranscriptEntry {
  id: string;
  speaker: "user" | "pami";
  text: string;
}

interface VoiceConsoleProps {
  selectedLang: string;
  onSelectLang: (langCode: string) => void;
}

export function VoiceConsole({
  selectedLang,
  onSelectLang,
}: VoiceConsoleProps) {
  const currentLang = useMemo(
    () =>
      SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) ??
      SUPPORTED_LANGUAGES[0],
    [selectedLang]
  );

  const [phase, setPhase] = useState<SessionPhase>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isPamiSpeaking, setIsPamiSpeaking] = useState(false);
  const [textDraft, setTextDraft] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [energyLevel, setEnergyLevel] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const playbackRef = useRef<PcmPlaybackQueue | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const inputAnalyserRef = useRef<AnalyserNode | null>(null);
  const inputDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const isMutedRef = useRef(false);
  const phaseRef = useRef<SessionPhase>("idle");
  const animFrameRef = useRef<number | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [transcript]);

  const appendTranscriptChunk = useCallback(
    (speaker: "user" | "pami", chunk: string) => {
      if (!chunk) return;
      setTranscript((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.speaker === speaker) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...last,
            text: last.text + chunk,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            speaker,
            text: chunk,
          },
        ];
      });
    },
    []
  );

  const stopSession = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    if (processorRef.current) {
      processorRef.current.onaudioprocess = null;
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }

    if (inputCtxRef.current && inputCtxRef.current.state !== "closed") {
      void inputCtxRef.current.close();
    }
    inputCtxRef.current = null;
    inputAnalyserRef.current = null;
    inputDataRef.current = null;

    if (playbackRef.current) {
      playbackRef.current.dispose();
      playbackRef.current = null;
    }

    if (wsRef.current) {
      if (
        wsRef.current.readyState === WebSocket.OPEN ||
        wsRef.current.readyState === WebSocket.CONNECTING
      ) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }

    setPhase("idle");
    setIsPamiSpeaking(false);
    setIsMuted(false);
    setEnergyLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, [stopSession]);

  const startEnergyLoop = useCallback(() => {
    const tick = () => {
      let outLevel = 0;
      let inLevel = 0;

      if (playbackRef.current) {
        outLevel = playbackRef.current.getOutputEnergy();
        setIsPamiSpeaking(playbackRef.current.isPlaying());
      }

      if (
        !isMutedRef.current &&
        inputAnalyserRef.current &&
        inputDataRef.current
      ) {
        inputAnalyserRef.current.getByteFrequencyData(inputDataRef.current);
        let sum = 0;
        for (let i = 0; i < inputDataRef.current.length; i++) {
          sum += inputDataRef.current[i];
        }
        inLevel = Math.min(1, sum / (inputDataRef.current.length * 110));
      }

      setEnergyLevel(Math.max(outLevel, inLevel));
      if (phaseRef.current !== "idle") {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
  }, []);

  const connectSession = useCallback(
    async (initialText?: string) => {
      setErrorMessage(null);
      setPhase("connecting");

      const playback = new PcmPlaybackQueue();
      playback.ensureContext();
      playbackRef.current = playback;

      let micStream: MediaStream | null = null;
      try {
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch {
        // Microphone denied or unavailable; allow text-to-voice interaction if user sent text
        if (!initialText) {
          playback.dispose();
          playbackRef.current = null;
          setPhase("idle");
          setErrorMessage(
            "Accès au microphone requis pour parler, ou saisissez votre question ci-dessous."
          );
          return;
        }
      }

      if (micStream) {
        streamRef.current = micStream;
        const inputCtx = new AudioContext({ sampleRate: 16000 });
        inputCtxRef.current = inputCtx;
        if (inputCtx.state === "suspended") {
          await inputCtx.resume();
        }

        const source = inputCtx.createMediaStreamSource(micStream);
        const analyser = inputCtx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.8;
        inputAnalyserRef.current = analyser;
        inputDataRef.current = new Uint8Array(analyser.frequencyBinCount);

        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        source.connect(analyser);
        analyser.connect(processor);
        processor.connect(inputCtx.destination);

        processor.onaudioprocess = (event) => {
          if (isMutedRef.current) return;
          const ws = wsRef.current;
          if (!ws || ws.readyState !== WebSocket.OPEN) return;
          const channelData = event.inputBuffer.getChannelData(0);
          const base64 = downsampleFloat32To16kPcmBase64(
            channelData,
            inputCtx.sampleRate
          );
          ws.send(JSON.stringify({ audio: base64 }));
        };
      }

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(
        `${protocol}//${window.location.host}/live?lang=${encodeURIComponent(selectedLang)}`
      );
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            ready?: boolean;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
            closed?: boolean;
          };

          if (msg.error) {
            setErrorMessage(msg.error);
            stopSession();
            return;
          }

          if (msg.ready) {
            setPhase("active");
            startEnergyLoop();
            if (initialText && ws.readyState === WebSocket.OPEN) {
              appendTranscriptChunk("user", initialText);
              ws.send(JSON.stringify({ text: initialText }));
            }
          }

          if (msg.audio && playbackRef.current) {
            playbackRef.current.enqueueBase64Pcm24k(msg.audio);
          }

          if (msg.interrupted && playbackRef.current) {
            playbackRef.current.interrupt();
            setIsPamiSpeaking(false);
          }

          if (msg.inputTranscript) {
            appendTranscriptChunk("user", msg.inputTranscript);
          }

          if (msg.outputTranscript) {
            appendTranscriptChunk("pami", msg.outputTranscript);
          }

          if (msg.closed) {
            stopSession();
          }
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onerror = () => {
        setErrorMessage(
          "La connexion vocale avec Pami a été interrompue. Veuillez réessayer."
        );
        stopSession();
      };

      ws.onclose = () => {
        if (phaseRef.current !== "idle") {
          stopSession();
        }
      };
    },
    [appendTranscriptChunk, selectedLang, startEnergyLoop, stopSession]
  );

  const handleLanguageChange = (langCode: string) => {
    onSelectLang(langCode);
    if (
      wsRef.current &&
      wsRef.current.readyState === WebSocket.OPEN &&
      phase === "active"
    ) {
      wsRef.current.send(JSON.stringify({ lang: langCode }));
    }
  };

  const handleSendText = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean) return;
    setTextDraft("");

    if (
      phase === "active" &&
      wsRef.current &&
      wsRef.current.readyState === WebSocket.OPEN
    ) {
      appendTranscriptChunk("user", clean);
      wsRef.current.send(JSON.stringify({ text: clean }));
      return;
    }

    if (phase === "idle") {
      await connectSession(clean);
    }
  };

  const statusText = useMemo(() => {
    if (phase === "connecting") return currentLang.uiLabels.connecting;
    if (phase === "active") {
      if (isPamiSpeaking) return currentLang.uiLabels.speaking;
      if (isMuted) return currentLang.uiLabels.muted;
      return currentLang.uiLabels.listening;
    }
    return `${currentLang.nativeName} · Voix féminine professionnelle`;
  }, [currentLang, isMuted, isPamiSpeaking, phase]);

  const orbScale = 1 + energyLevel * 0.14;
  const outerRingScale = 1 + energyLevel * 0.24;

  return (
    <div className="flex flex-col gap-8">
      {/* Language Selector Tabs */}
      <div
        role="tablist"
        aria-label="Langue de conversation avec Pami"
        className="flex flex-wrap items-center gap-1.5 border-b border-[#8F6A23]/15 pb-4"
      >
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isSelected = lang.code === selectedLang;
          return (
            <button
              key={lang.code}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-[#1E1912] text-[#FBF6EA]"
                  : "text-[#625440] hover:text-[#1E1912] hover:bg-[#F5ECD7]"
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>

      {/* Sculptural Golden Cream Voice Dial */}
      <div className="relative flex flex-col items-center justify-center rounded-2xl bg-[#FFFDF8]/75 border border-[#8F6A23]/20 px-6 py-10 sm:px-10 sm:py-12">
        <div className="relative flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52">
          {/* Outer champagne ring */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#C69E4B]/35 transition-transform duration-150 ease-out"
            style={{ transform: `scale(${outerRingScale})` }}
          />
          {/* Middle harmonic ring */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full border border-[#8F6A23]/30 transition-transform duration-150 ease-out"
            style={{ transform: `scale(${orbScale})` }}
          />
          {/* Core medallion */}
          <button
            type="button"
            onClick={() => {
              if (phase === "idle") {
                void connectSession();
              } else {
                stopSession();
              }
            }}
            disabled={phase === "connecting"}
            aria-label={
              phase === "idle"
                ? currentLang.uiLabels.startCta
                : currentLang.uiLabels.stopCta
            }
            className={`relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-sm ${
              phase === "active"
                ? "bg-[#1E1912] text-[#FBF6EA] hover:bg-[#2F281E]"
                : "bg-gradient-to-br from-[#F7E8C3] via-[#EAD093] to-[#C69E4B] text-[#1E1912] hover:brightness-[1.03] border border-[#8F6A23]/30"
            }`}
          >
            {phase === "active" ? (
              isPamiSpeaking ? (
                <Volume2 className="w-6 h-6" aria-hidden="true" />
              ) : (
                <PhoneOff className="w-5 h-5" aria-hidden="true" />
              )
            ) : (
              <Mic className="w-6 h-6" aria-hidden="true" />
            )}
            <span className="font-serif text-lg tracking-wide font-medium">
              Pami
            </span>
          </button>
        </div>

        {/* Status & Primary Controls */}
        <p
          aria-live="polite"
          className="mt-6 text-xs font-medium tracking-wide text-[#625440] text-center"
        >
          {statusText}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {phase === "idle" ? (
            <button
              type="button"
              onClick={() => void connectSession()}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FFFDF8] bg-[#1E1912] hover:bg-[#342C20] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mic className="w-4 h-4" aria-hidden="true" />
              <span>{currentLang.uiLabels.startCta}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1E1912] bg-[#F5ECD7] hover:bg-[#EDE0C4] border border-[#8F6A23]/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isMuted ? (
                  <MicOff className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {isMuted
                    ? currentLang.uiLabels.unmute
                    : currentLang.uiLabels.mute}
                </span>
              </button>
              <button
                type="button"
                onClick={stopSession}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#FFFDF8] bg-[#8F6A23] hover:bg-[#76561A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PhoneOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{currentLang.uiLabels.stopCta}</span>
              </button>
            </>
          )}
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="mt-4 text-xs text-[#8F2D23] bg-[#8F2D23]/8 border border-[#8F2D23]/20 rounded-lg px-4 py-2.5 text-center max-w-md"
          >
            {errorMessage}
          </p>
        )}

        {/* Editorial Transcript Stream */}
        <div className="w-full mt-8 pt-6 border-t border-[#8F6A23]/15">
          {transcript.length === 0 ? (
            <p className="text-xs leading-relaxed text-[#625440] text-center max-w-md mx-auto">
              {currentLang.uiLabels.emptyTranscript}
            </p>
          ) : (
            <div className="max-h-44 overflow-y-auto space-y-3 pr-1">
              {transcript.map((entry) => (
                <div
                  key={entry.id}
                  className={`text-sm leading-relaxed ${
                    entry.speaker === "pami"
                      ? "text-[#1E1912]"
                      : "text-[#625440] italic"
                  }`}
                >
                  <span className="font-serif text-base font-medium text-[#8F6A23] mr-2">
                    {entry.speaker === "pami" ? "Pami :" : "Vous :"}
                  </span>
                  <span>{entry.text}</span>
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>
          )}

          {/* Quick Starters & Text Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSendText(textDraft);
            }}
            className="mt-5 flex items-center gap-2"
          >
            <input
              type="text"
              value={textDraft}
              onChange={(e) => setTextDraft(e.target.value)}
              placeholder={currentLang.uiLabels.inputPlaceholder}
              aria-label={currentLang.uiLabels.inputPlaceholder}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#FBF6EA] border border-[#8F6A23]/25 rounded-lg text-[#1E1912] placeholder:text-[#625440]/70 focus:border-[#8F6A23] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!textDraft.trim() || phase === "connecting"}
              aria-label={currentLang.uiLabels.send}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#FFFDF8] bg-[#8F6A23] hover:bg-[#76561A] disabled:opacity-45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{currentLang.uiLabels.send}</span>
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2">
            {currentLang.starters.map((starter) => (
              <button
                key={starter}
                type="button"
                disabled={phase === "connecting"}
                onClick={() => void handleSendText(starter)}
                className="text-left text-xs text-[#625440] hover:text-[#1E1912] bg-[#F5ECD7]/70 hover:bg-[#F5ECD7] border border-[#8F6A23]/15 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
              >
                {starter}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

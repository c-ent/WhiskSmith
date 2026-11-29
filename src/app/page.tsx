"use client";

import { Fragment, type PointerEvent, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Q, P } from "./data.js";
import { createScene } from "./three/createScene.js";

type Screen = "intro" | "quiz" | "result";
type Choice = [string, string, number | [number, number] | [boolean, number | null] | [string, string] | string];
type QuestionData = [string, Choice[]];
type SceneApi = ReturnType<typeof createScene>;

const STORAGE_KEY = "whiskmith_state_v1";
const questions = Q as unknown as QuestionData[];
const personas = P as unknown as [string, string][];

const subscribeReducedMotion = (callback: () => void) => {
  if (typeof window.matchMedia !== "function") return () => {};
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener?.("change", callback);
  return () => query.removeEventListener?.("change", callback);
};
const getReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerReducedMotion = () => false;

const toCssHex = (value: unknown, fallback: string) =>
  typeof value === "number" ? `#${value.toString(16).padStart(6, "0")}` : fallback;

const Words = ({ text }: { text: string }) => (
  <>
    {text.split(" ").map((word, index) => (
      <Fragment key={`${word}-${index}`}>
        <span className="word" aria-hidden="true" style={{ animationDelay: `${index * 0.09 + 0.1}s` }}>
          {word}
        </span>{" "}
      </Fragment>
    ))}
  </>
);

const DrinkFallback = ({ answers }: { answers: number[] }) => {
  const baseColor = answers[0] !== undefined ? toCssHex(questions[0][1][answers[0]][2], "#c68b59") : "#c68b59";
  const pureeColor = answers[1] !== undefined ? toCssHex(questions[1][1][answers[1]][2], "#e0607e") : "#e0607e";
  const foamColor = answers[3] !== undefined ? toCssHex(questions[3][1][answers[3]][2], "#fff4dc") : "#fff4dc";
  const strawColors = answers[9] !== undefined && Array.isArray(questions[9][1][answers[9]][2])
    ? (questions[9][1][answers[9]][2] as [string, string])
    : ["#ffffff", "#d83a3a"];

  return (
    <svg className="fallback-drink" viewBox="0 0 180 240" aria-hidden="true">
      <defs>
        <linearGradient id="glass-shine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      {/* Straw */}
      {answers[9] !== undefined && (
        <g transform="rotate(-8 98 90)">
          <rect x="94" y="18" width="9" height="165" rx="4.5" fill={strawColors[0]} />
          <rect x="94" y="34" width="9" height="14" fill={strawColors[1]} />
          <rect x="94" y="64" width="9" height="14" fill={strawColors[1]} />
          <rect x="94" y="94" width="9" height="14" fill={strawColors[1]} />
        </g>
      )}
      {/* Cup body */}
      <path d="M40 66 L140 66 L124 214 Q90 224 56 214 Z" fill="url(#glass-shine)" stroke="rgba(245,236,220,0.35)" strokeWidth="2.5" />
      {/* Base & puree layers */}
      <path d="M47 112 L133 112 L122 211 Q90 219 58 211 Z" fill={baseColor} opacity="0.88" />
      <path d="M52 162 Q90 154 128 162 L122 211 Q90 219 58 211 Z" fill={pureeColor} opacity="0.85" />
      {/* Foam */}
      {answers[3] !== undefined && (
        <path d="M42 86 Q90 74 138 86 L134 114 Q90 120 46 114 Z" fill={foamColor} opacity="0.95" />
      )}
    </svg>
  );
};

async function exportDrinkCard(
  snapshotUrl: string,
  personaTitle: string,
  personaDescription: string,
  ingredients: string[],
) {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Snapshot load failed"));
    img.src = snapshotUrl;
  });

  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 960;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  const bg = ctx.createRadialGradient(360, 260, 40, 360, 480, 620);
  bg.addColorStop(0, "#352822");
  bg.addColorStop(1, "#1e1715");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 960);

  const scale = Math.min(590 / img.width, 535 / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  ctx.drawImage(img, (720 - drawW) / 2, 52 + (535 - drawH) / 2, drawW, drawH);

  ctx.fillStyle = "#f5ecdc";
  ctx.font = "600 28px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("whiskmith", 48, 64);

  ctx.textAlign = "center";
  ctx.font = "400 42px Georgia, serif";
  ctx.fillText(personaTitle, 360, 665, 620);

  ctx.fillStyle = "#cfc2b2";
  ctx.font = "400 20px system-ui, sans-serif";
  const words = personaDescription.split(" ");
  let line = "";
  let y = 716;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 560) {
      ctx.fillText(line, 360, y);
      line = word;
      y += 28;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 360, y);

  ctx.fillStyle = "#e8b86d";
  ctx.font = "600 16px system-ui, sans-serif";
  ctx.fillText(ingredients.slice(0, 5).join(" · "), 360, 835, 620);
  ctx.fillText(ingredients.slice(5).join(" · "), 360, 865, 620);

  const link = document.createElement("a");
  link.download = "whiskmith-drink-card.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  return true;
}

export default function Home() {
  const shellRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introHeadingRef = useRef<HTMLHeadingElement>(null);
  const quizHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const quizChipsRef = useRef<HTMLDivElement>(null);
  const didMountFocus = useRef(false);

  const scene = useRef<SceneApi | null>(null);
  const lock = useRef(false);
  const timer = useRef<number | null>(null);
  const copyTimer = useRef<number | null>(null);

  const [screen, setScreen] = useState<Screen>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | false>(false);
  const [copyFallbackText, setCopyFallbackText] = useState<string | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const [locked, setLocked] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    if (canvasRef.current) {
      const api = createScene(canvasRef.current, {
        reducedMotion: getReducedMotion(),
        onContextLost: () => setWebglOk(false),
      });
      scene.current = api;
      if (api.webgl === false) {
        queueMicrotask(() => setWebglOk(false));
      }
    }

    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { screen?: Screen; index?: number; answers?: number[] };
        if (
          saved &&
          Array.isArray(saved.answers) &&
          (saved.screen === "quiz" || saved.screen === "result")
        ) {
          const validAnswers = saved.answers.slice(0, questions.length);
          const safeIndex = Math.min(Math.max(saved.index ?? validAnswers.length, 0), questions.length - 1);
          queueMicrotask(() => {
            setAnswers(validAnswers);
            setIndex(safeIndex);
            setScreen(saved.screen!);
          });
          scene.current?.start();
          scene.current?.setAnswers(validAnswers);
          scene.current?.apply();
          if (saved.screen === "result") scene.current?.finish();
        }
      }
    } catch {
      // Ignore storage errors in restricted environments.
    }

    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
      scene.current?.dispose();
    };
  }, []);

  useEffect(() => {
    scene.current?.setReducedMotion?.(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ screen, index, answers }));
    } catch {
      // Ignore storage errors.
    }
  }, [screen, index, answers]);

  useEffect(() => {
    if (!didMountFocus.current) {
      didMountFocus.current = true;
      return;
    }
    const target =
      screen === "intro"
        ? introHeadingRef.current
        : screen === "quiz"
          ? quizHeadingRef.current
          : resultHeadingRef.current;
    target?.focus({ preventScroll: true });
  }, [screen, index]);

  const persona = useMemo(() => {
    const tally = [0, 0, 0, 0];
    answers.forEach((answer, questionIndex) => {
      tally[(answer + questionIndex) % 4] += 1;
    });
    return tally.indexOf(Math.max(...tally));
  }, [answers]);

  const begin = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    lock.current = false;
    setLocked(false);
    scene.current?.start();
    setAnswers([]);
    setIndex(0);
    setPicked(null);
    setCopied(false);
    setCopyFallbackText(null);
    setScreen("quiz");
  }, []);

  const pick = useCallback(
    (answer: number) => {
      if (lock.current || !scene.current) return;
      lock.current = true;
      setLocked(true);
      setPicked(answer);
      const next = [...answers.slice(0, index), answer];
      setAnswers(next);
      scene.current.setAnswers(next);
      scene.current.launch(index, answer, () => scene.current?.apply());
      timer.current = window.setTimeout(
        () => {
          timer.current = null;
          lock.current = false;
          setLocked(false);
          setPicked(null);
          if (index < questions.length - 1) setIndex((value) => value + 1);
          else {
            scene.current?.finish();
            setScreen("result");
          }
        },
        reducedMotion ? 80 : 550,
      );
    },
    [answers, index, reducedMotion],
  );

  const back = useCallback(() => {
    if (!index || lock.current) return;
    const previous = answers.slice(0, index - 1);
    setAnswers(previous);
    setIndex((value) => value - 1);
    setPicked(null);
    scene.current?.back(previous);
  }, [answers, index]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && screen === "quiz") {
        back();
      } else if (
        event.key === "Enter" &&
        screen === "intro" &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        begin();
      } else if (screen === "quiz" && !locked && ["1", "2", "3", "4"].includes(event.key)) {
        const optionIndex = Number(event.key) - 1;
        if (optionIndex < questions[index][1].length) pick(optionIndex);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen, index, locked, back, begin, pick]);

  const save = async () => {
    const recipe = answers
      .map((answer, questionIndex) => questions[questionIndex][1][answer][1])
      .join(", ");
    const text = `My whiskmith persona: ${personas[persona][0]}\n${recipe}`;

    const snapshot = scene.current?.snapshot?.();
    let exportedCard = false;
    if (snapshot) {
      try {
        exportedCard = await exportDrinkCard(
          snapshot,
          personas[persona][0],
          personas[persona][1],
          answers.map((answer, questionIndex) => questions[questionIndex][1][answer][1]),
        );
      } catch {
        exportedCard = false;
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopyFallbackText(null);
      setCopied(exportedCard ? "Saved ✓" : "Copied ✓");
    } catch {
      setCopyFallbackText(text);
      setCopied(exportedCard ? "Saved · copy" : "Copy below");
    }

    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2600);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== "mouse" || !shellRef.current) return;
    const x = (event.clientX / window.innerWidth) * 100;
    const y = (event.clientY / window.innerHeight) * 100;
    shellRef.current.style.setProperty("--mx", `${x.toFixed(1)}%`);
    shellRef.current.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  useEffect(() => {
    const el = quizChipsRef.current;
    if (!el || screen !== "quiz") return;
    if (typeof el.scrollTo === "function") {
      el.scrollTo({ left: el.scrollWidth, behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      el.scrollLeft = el.scrollWidth;
    }
  }, [answers.length, screen, reducedMotion]);

  const [question, options] = questions[index];
  const ingredients = answers.map((answer, questionIndex) => questions[questionIndex][1][answer][1]);

  return (
    <main ref={shellRef} className="experience-shell" onPointerMove={onPointerMove}>
      <div className="blob b1" aria-hidden="true" />
      <div className="blob b2" aria-hidden="true" />
      <canvas id="c" ref={canvasRef} aria-hidden="true" />
      {!webglOk && <DrinkFallback answers={answers} />}
      <div className="logo">whiskmith</div>

      <div className="sr-only" aria-live="polite">
        {screen === "quiz"
          ? `Question ${index + 1} of ${questions.length}: ${question}`
          : screen === "result"
            ? `Your drink persona: ${personas[persona][0]}`
            : ""}
      </div>

      <section
        className={`scr ${screen === "intro" ? "on" : ""}`}
        id="intro"
        aria-hidden={screen !== "intro"}
        inert={screen !== "intro"}
      >
        <h1 ref={introHeadingRef} tabIndex={-1} aria-label="Craft your drink persona">
          <Words text="Craft your drink persona" />
        </h1>
        <p className="sub">Ten quick questions, one layered drink made only for you.</p>
        <button className="btn" onClick={begin}>Whisk Your Vibe</button>
      </section>

      <section
        className={`scr ${screen === "quiz" ? "on" : ""}`}
        id="quiz"
        aria-hidden={screen !== "quiz"}
        inert={screen !== "quiz"}
      >
        <div className="w">
          <div className="top">
            <button id="back" onClick={back} disabled={!index} aria-disabled={!index || locked}>
              ← Back
            </button>
            <span>{index + 1} / {questions.length}</span>
          </div>
          <div
            className="bar"
            role="progressbar"
            aria-valuenow={index + 1}
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-label="Quiz progress"
          >
            <i style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>
          <h2 ref={quizHeadingRef} tabIndex={-1} key={index} aria-label={question}>
            <Words text={question} />
          </h2>
          <div id="opts">
            {options.map((option: [string, string, unknown], optionIndex: number) => (
              <button
                key={`${index}-${optionIndex}`}
                className={`opt ${picked === optionIndex ? "pk" : ""}`}
                style={{ animationDelay: `${0.25 + optionIndex * 0.08}s` }}
                onClick={() => pick(optionIndex)}
                aria-disabled={locked}
              >
                {option[0]}
              </button>
            ))}
          </div>
        </div>
        <div ref={quizChipsRef} className="chips">
          {ingredients.map((ingredient, ingredientIndex) => (
            <span key={`${ingredientIndex}-${ingredient}`} className="chip">{ingredient}</span>
          ))}
        </div>
      </section>

      <section
        className={`scr ${screen === "result" ? "on" : ""}`}
        id="res"
        aria-label="Your drink persona"
        aria-hidden={screen !== "result"}
        inert={screen !== "result"}
      >
        {screen === "result" && (
          <h1 ref={resultHeadingRef} tabIndex={-1} key={persona} aria-label={personas[persona][0]}>
            <Words text={personas[persona][0]} />
          </h1>
        )}
        <p className="sub">{personas[persona][1]}</p>
        {screen === "result" && ingredients.length > 0 && (
          <p className="recipe-line" aria-label="Selected ingredients">
            {ingredients.join(" · ")}
          </p>
        )}
        <div className="acts">
          <button className="btn ghost" onClick={begin}>Retake quiz</button>
          <button
            type="button"
            className="btn dl-act"
            onClick={save}
            aria-live="polite"
            aria-label={copied ? String(copied) : "Download drink card"}
            title={copied ? String(copied) : "Download drink card"}
          >
            {copied ? (
              <svg className="dl-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 10.5 8.25 14.25 15.5 6.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg className="dl-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M10 3.25v9.5m0 0-3.5-3.5m3.5 3.5 3.5-3.5M4 15.75h12"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
        {copyFallbackText && (
          <div className="copy-fallback">
            <label htmlFor="recipe-copy" className="copy-fallback-label">
              Select &amp; copy your recipe:
            </label>
            <textarea
              id="recipe-copy"
              className="copy-fallback-input"
              readOnly
              rows={3}
              value={copyFallbackText}
              onFocus={(event) => event.currentTarget.select()}
            />
          </div>
        )}
      </section>
    </main>
  );
}

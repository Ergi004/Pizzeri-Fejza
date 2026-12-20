"use client";

import Image from "next/image";
import { PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  FaClock,
  FaFire,
  FaPause,
  FaPlay,
  FaSignOutAlt,
  FaStar,
  FaTrophy,
  FaVolumeMute,
  FaVolumeUp,
} from "react-icons/fa";
import type { ScoreErrorCode } from "@/lib/gameErrors";
import { defaultSubmitsPerWeek } from "@/lib/gamePlayer";
import { defaultReviewUrl } from "@/lib/gameReview";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";
import {
  badItems,
  boxImage,
  catcherBottom,
  catcherHeight,
  catcherWidth,
  clampPlayerRatio,
  createGameState,
  effectDurationMs,
  gameDurationMs,
  getStreakBonus,
  goodItems,
  itemSize,
  stepGame,
} from "./gameEngine";
import { PlayerForm } from "./PlayerForm";
import {
  countSubmits,
  Player,
  readHasReviewed,
  readWeeklyBest,
  recordScore,
  saveHasReviewed,
  savePlayer,
} from "./playerStore";
import { PublicLeaderboard } from "./PublicLeaderboard";
import { ReviewModal } from "./ReviewModal";
import { useGameSound } from "./useGameSound";
import { useScoreSync } from "./useScoreSync";

type Phase =
  | "idle"
  | "register"
  | "countdown"
  | "playing"
  | "paused"
  | "finished";

type GameSettings = {
  gameOnline: boolean;
  maxScore: number;
  maxSubmissionsPerPhone?: number;
  reviewUrl?: string;
  prizes: {
    first: string;
    second: string;
    third: string;
  };
};

const fallbackMaxScore = 6000;
const countdownStepMs = 650;
const keyboardSpeed = 1.5; // Playfield widths per second.
const lowTimeSeconds = 10;
// Lets the player see the final score before the review pop-up covers it.
const reviewDelayMs = 900;
const defaultPrizes: GameSettings["prizes"] = {
  first: "Free large pizza",
  second: "Free medium pizza",
  third: "Free small pizza",
};
const prizePlaces = [
  { place: "first", label: "firstPrize", medal: "bg-[#f6c453]" },
  { place: "second", label: "secondPrize", medal: "bg-[#d9d4cc]" },
  { place: "third", label: "thirdPrize", medal: "bg-[#dda06a]" },
] as const;

const roundButton =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#211713] text-white shadow-md transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#b91c1c] px-7 py-3 text-sm font-black uppercase text-white shadow-lg transition hover:bg-[#991b1b] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c453]";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-full border-2 border-white/35 px-7 py-3 text-sm font-black uppercase text-white transition hover:border-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c453]";

const inlineScreen =
  "relative z-30 flex min-h-[34rem] flex-col items-center justify-center bg-[#211713]/90 p-4 py-6 text-center text-white";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const PizzaGame = ({ locale = defaultLocale }: { locale?: Locale }) => {
  const t = getDictionary(locale).game;
  const [settings, setSettings] = useState<GameSettings | null>(null);
  const [leaderboardRefresh, setLeaderboardRefresh] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [countdown, setCountdown] = useState(3);
  // One snapshot per frame keeps score, timer and items always in sync.
  const [game, setGame] = useState(createGameState);
  const [playerRatio, setPlayerRatio] = useState(0.5);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const { isMuted, toggleMuted, unlock, play } = useGameSound();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [player, setPlayer] = useState<Player | null>(null);
  const refreshLeaderboard = useCallback(
    () => setLeaderboardRefresh((value) => value + 1),
    []
  );
  const submitsPerWeek =
    settings?.maxSubmissionsPerPhone || defaultSubmitsPerWeek;
  const { saveState, submitScore, resetSaveState, retry } = useScoreSync(
    submitsPerWeek,
    refreshLeaderboard
  );
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef(game);
  const playerRatioRef = useRef(0.5);
  const heldKeys = useRef({ left: false, right: false });
  const maxScoreRef = useRef(fallbackMaxScore);

  const isActive =
    phase === "countdown" || phase === "playing" || phase === "paused";
  const secondsLeft = Math.ceil((gameDurationMs - game.elapsedMs) / 1000);
  const isLowTime = secondsLeft <= lowTimeSeconds;
  const streakBonus = getStreakBonus(game.streak);

  const movePlayer = useCallback((ratio: number) => {
    const width = fieldRef.current?.clientWidth || 360;
    playerRatioRef.current = clampPlayerRatio(ratio, width);
    setPlayerRatio(playerRatioRef.current);
  }, []);

  useEffect(() => {
    fetch("/api/game/settings", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load game settings.");
        }

        return response.json() as Promise<GameSettings>;
      })
      .then((nextSettings) => {
        maxScoreRef.current = nextSettings.maxScore || fallbackMaxScore;
        setSettings(nextSettings);
      })
      .catch(() => setSettings(null));
  }, []);

  useEffect(() => {
    const updateScreenMode = () => {
      // Large tablets are wider than 1024px in landscape, so also check for touch.
      const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
      setIsLargeScreen(window.innerWidth > 1024 && !isTouchDevice);
    };

    updateScreenMode();
    window.addEventListener("resize", updateScreenMode);

    return () => window.removeEventListener("resize", updateScreenMode);
  }, []);

  // The game covers the whole screen, so the page behind it must not scroll.
  useEffect(() => {
    if (!isActive) {
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isActive]);

  // These screens can be taller than the phone, so show them from the top.
  useEffect(() => {
    if (phase === "register" || phase === "finished") {
      fieldRef.current?.scrollIntoView({ block: "start" });
    }
  }, [phase]);

  // Not tied to the settings request: if it fails, the pop-up still shows.
  const reviewUrl = settings?.reviewUrl || defaultReviewUrl;

  useEffect(() => {
    if (phase !== "finished" || readHasReviewed()) {
      return;
    }

    const timeout = window.setTimeout(
      () => setIsReviewOpen(true),
      reviewDelayMs
    );

    return () => window.clearTimeout(timeout);
  }, [phase, reviewUrl]);

  useEffect(() => {
    if (phase !== "countdown") {
      return;
    }

    if (countdown === 0) {
      setPhase("playing");
      return;
    }

    play("tick");
    const timeout = window.setTimeout(
      () => setCountdown((value) => value - 1),
      countdownStepMs
    );

    return () => window.clearTimeout(timeout);
  }, [countdown, phase, play]);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const pause = () =>
      setPhase((current) =>
        current === "playing" || current === "countdown" ? "paused" : current
      );
    const onVisibilityChange = () => {
      if (document.hidden) {
        pause();
      }
    };
    const onKey = (event: KeyboardEvent) => {
      const isDown = event.type === "keydown";

      if (event.key === "ArrowLeft") {
        heldKeys.current.left = isDown;
      } else if (event.key === "ArrowRight") {
        heldKeys.current.right = isDown;
      } else if (event.key === "Escape" && isDown) {
        pause();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);

    return () => {
      heldKeys.current = { left: false, right: false };
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
    };
  }, [isActive]);

  useEffect(() => {
    if (phase !== "playing") {
      return;
    }

    let animationFrame = 0;
    let lastFrameAt = performance.now();

    const celebrateCatch = (kind: "good" | "bad", isBig: boolean) => {
      play(kind === "bad" ? "bad" : isBig ? "golden" : "good");
      navigator.vibrate?.(kind === "bad" ? [40, 30, 40] : 12);

      if (prefersReducedMotion()) {
        return;
      }

      if (kind === "bad") {
        fieldRef.current?.animate(
          [0, -7, 7, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
          { duration: 260 }
        );
        flashRef.current?.animate([{ opacity: 0.35 }, { opacity: 0 }], {
          duration: 320,
        });
      } else {
        boxRef.current?.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.12, 0.88)" },
            { transform: "scale(0.97, 1.05)" },
            { transform: "scale(1)" },
          ],
          { duration: 200, easing: "ease-out" }
        );
      }
    };

    const frame = (now: number) => {
      const field = fieldRef.current;
      const frameMs = now - lastFrameAt;
      lastFrameAt = now;

      if (field) {
        const direction =
          Number(heldKeys.current.right) - Number(heldKeys.current.left);

        if (direction !== 0) {
          movePlayer(
            playerRatioRef.current + (direction * keyboardSpeed * frameMs) / 1000
          );
        }

        const previous = gameRef.current;
        const next = stepGame(
          previous,
          frameMs,
          playerRatioRef.current,
          { width: field.clientWidth, height: field.clientHeight },
          maxScoreRef.current
        );
        const newCatches = next.effects.filter(
          (effect) => effect.id >= previous.nextId
        );

        if (newCatches.some((effect) => effect.kind === "bad")) {
          celebrateCatch("bad", false);
        } else if (newCatches.length > 0) {
          celebrateCatch(
            "good",
            newCatches.some((effect) => effect.points >= 40) ||
              getStreakBonus(next.streak) > getStreakBonus(previous.streak)
          );
        }

        gameRef.current = next;
        setGame(next);

        if (next.elapsedMs >= gameDurationMs) {
          play("end");
          setPhase("finished");

          if (player) {
            recordScore(player.phone, next.score);
          }

          return;
        }
      }

      animationFrame = window.requestAnimationFrame(frame);
    };

    animationFrame = window.requestAnimationFrame(frame);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [movePlayer, phase, play, player]);

  const resetGame = () => {
    gameRef.current = createGameState();
    setGame(gameRef.current);
    movePlayer(0.5);
  };

  const beginCountdown = () => {
    unlock();
    setCountdown(3);
    setPhase("countdown");
  };

  const startGame = (nextPlayer: Player) => {
    savePlayer(nextPlayer);
    setPlayer(nextPlayer);
    resetSaveState();
    resetGame();
    beginCountdown();
  };

  const leaveGame = () => {
    resetGame();
    setPhase("idle");
  };

  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (phase !== "playing") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    movePlayer((event.clientX - rect.left) / rect.width);
  };

  // Stored prizes are English defaults; translate those, keep custom text as is.
  const prizeLabel = (place: keyof GameSettings["prizes"]) => {
    const stored = settings?.prizes?.[place];
    return stored && stored !== defaultPrizes[place] ? stored : t.prizes[place];
  };

  const result =
    phase === "finished" && player
      ? {
          player,
          best: readWeeklyBest(player.phone),
          submitsLeft: Math.max(0, submitsPerWeek - countSubmits(player.phone)),
        }
      : null;
  const canSubmit =
    !!result &&
    game.score > 0 &&
    result.submitsLeft > 0 &&
    saveState.status === "none";

  const saveErrorText = (errors: string[]) =>
    errors
      .filter((code): code is ScoreErrorCode => code in t.saveErrors)
      .map((code) => t.saveErrors[code])
      .join(" ") || t.saveErrors.saveFailed;

  const hud = (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 p-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPhase("paused")}
          aria-label={t.pause}
          className={`pointer-events-auto ${roundButton}`}
        >
          <FaPause />
        </button>
        <div
          className={`flex h-11 min-w-[5.25rem] items-center justify-center gap-2 rounded-full px-4 text-lg font-black tabular-nums shadow-md transition-colors ${
            isLowTime
              ? "bg-[#b91c1c] text-white motion-safe:animate-pulse"
              : "bg-white text-[#211713]"
          }`}
        >
          <FaClock
            aria-hidden="true"
            className={`text-sm ${isLowTime ? "" : "text-[#b91c1c]"}`}
          />
          <span data-testid="game-time">{secondsLeft}s</span>
        </div>
        <div className="ml-auto flex h-11 min-w-[5.25rem] items-center justify-center gap-2 rounded-full bg-white px-4 text-lg font-black tabular-nums text-[#211713] shadow-md">
          <FaStar aria-hidden="true" className="text-sm text-[#d97706]" />
          <span className="sr-only">{t.score}</span>
          <span data-testid="game-score">{game.score}</span>
        </div>
        <button
          type="button"
          onClick={toggleMuted}
          aria-label={isMuted ? t.soundOn : t.soundOff}
          className={`pointer-events-auto ${roundButton}`}
        >
          {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
        </button>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#211713]/15">
        <div
          className={`h-full origin-left rounded-full ${
            isLowTime ? "bg-[#b91c1c]" : "bg-[#d97706]"
          }`}
          style={{ transform: `scaleX(${1 - game.elapsedMs / gameDurationMs})` }}
        />
      </div>
      {game.streak >= 3 && (
        <p className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full bg-[#211713] px-4 py-1.5 text-sm font-black text-[#f6c453] shadow-md">
          <FaFire aria-hidden="true" />
          {t.combo} {game.streak}
          {streakBonus > 0 && (
            <span className="text-white">+{streakBonus}</span>
          )}
        </p>
      )}
    </div>
  );

  const startScreen = (
    <div className={inlineScreen}>
      <p className="text-3xl font-black">{t.ready}</p>
      <div className="mt-6 grid w-full max-w-xs gap-3 text-left">
        {[
          { title: t.catchThese, items: goodItems },
          { title: t.avoidThese, items: badItems },
        ].map((group) => (
          <div key={group.title} className="rounded-2xl bg-[#fff7ed] p-3">
            <p className="text-sm font-black text-[#211713]">{group.title}</p>
            <ul className="mt-2 grid grid-cols-4 gap-2">
              {group.items.map((item) => (
                <li key={item.key} className="text-center">
                  <Image
                    src={item.src}
                    alt={t.items[item.key]}
                    width={64}
                    height={64}
                    priority
                    className="mx-auto h-11 w-11 object-contain"
                  />
                  <span
                    className={`text-sm font-black ${
                      item.points > 0 ? "text-[#166534]" : "text-[#b91c1c]"
                    }`}
                  >
                    {item.points > 0 ? `+${item.points}` : item.points}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 max-w-xs text-sm leading-6 text-white/85">
        {t.comboHint}
      </p>
      <button type="button" onClick={() => setPhase("register")} className={`mt-5 ${primaryButton}`}>
        <FaPlay aria-hidden="true" className="text-xs" />
        {t.start}
      </button>
    </div>
  );

  const pauseScreen = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.paused}
      className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#211713]/90 p-6 text-center text-white"
    >
      <p className="text-4xl font-black">{t.paused}</p>
      <p className="mt-3 text-lg font-bold tabular-nums text-white/85">
        {game.score} {t.points}, {secondsLeft}s
      </p>
      <div className="mt-8 grid w-full max-w-[16rem] gap-3">
        <button
          type="button"
          autoFocus
          onClick={beginCountdown}
          className={primaryButton}
        >
          <FaPlay aria-hidden="true" className="text-xs" />
          {t.resume}
        </button>
        <button type="button" onClick={leaveGame} className={secondaryButton}>
          <FaSignOutAlt aria-hidden="true" />
          {t.leave}
        </button>
      </div>
    </div>
  );

  const resultScreen = (
    <div className={inlineScreen}>
      {/* Lets the player open the review pop-up again after "Maybe later". */}
      <button
        type="button"
        onClick={() => setIsReviewOpen(true)}
        aria-label={t.leaveReview}
        title={t.leaveReview}
        className="review-star-button absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-full bg-[#f6c453] text-xl text-[#211713] shadow-lg transition hover:bg-[#ffd76a] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <FaStar aria-hidden="true" />
      </button>
      <p className="text-lg font-black text-[#f6c453]">{t.gameOver}</p>
      <p className="mt-2 text-6xl font-black tabular-nums">{game.score}</p>
      <p className="mt-1 font-bold text-white/85">{t.points}</p>
      <dl className="mt-6 grid w-full max-w-xs grid-cols-2 gap-3">
        {[
          { label: t.caught, value: game.caught },
          { label: t.bestCombo, value: game.bestStreak },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse rounded-2xl bg-white/10 p-3"
          >
            <dt className="text-sm text-white/85">{stat.label}</dt>
            <dd className="text-2xl font-black tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
      {result && result.best > 0 && (
        <p className="mt-3 flex items-center gap-2 text-sm font-bold">
          <FaTrophy aria-hidden="true" className="text-[#f6c453]" />
          {t.weeklyBest}: {result.best}
        </p>
      )}
      <div role="status" className="mt-4 max-w-xs text-sm font-bold leading-6">
        {saveState.status === "saving" && t.saving}
        {saveState.status === "saved" &&
          `${t.savedTitle}${saveState.rank ? ` ${t.atRank} #${saveState.rank}` : ""}.`}
        {(saveState.status === "failed" || saveState.status === "rejected") && (
          <span className="block rounded-xl bg-white px-4 py-3 text-[#b91c1c]">
            {saveErrorText(saveState.errors)}
          </span>
        )}
      </div>
      {result && (
        <p className="mt-2 max-w-xs text-sm leading-6 text-white/85">
          {result.submitsLeft > 0
            ? t.submitsLeft(result.submitsLeft, submitsPerWeek)
            : t.noSubmitsLeft(submitsPerWeek)}
        </p>
      )}
      <div className="mt-5 grid w-full max-w-[17rem] gap-3">
        {saveState.status === "failed" && (
          <button type="button" onClick={retry} className={primaryButton}>
            {t.retry}
          </button>
        )}
        {result && canSubmit && (
          <button
            type="button"
            onClick={() =>
              submitScore(result.player, game.score, Math.round(game.elapsedMs))
            }
            className={primaryButton}
          >
            {t.submitScore}
          </button>
        )}
        {result && (
          <button
            type="button"
            onClick={() => startGame(result.player)}
            className={
              canSubmit || saveState.status === "failed"
                ? secondaryButton
                : primaryButton
            }
          >
            {t.playAgain}
          </button>
        )}
        <button
          type="button"
          onClick={leaveGame}
          className="min-h-11 text-sm font-black text-white/85 transition hover:text-white"
        >
          {t.back}
        </button>
      </div>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <section className="rounded-lg border border-[#ead7b7] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4">
          <h1 className="text-2xl font-black text-[#211713] sm:text-3xl">
            {t.title}
          </h1>
          <p className="mt-1 text-sm text-[#6f5a4d]">{t.description}</p>
        </div>

        {settings && !settings.gameOnline && !isActive ? (
          <div className="flex min-h-[28rem] items-center justify-center rounded-lg bg-[#fff7ed] p-6 text-center">
            <p className="font-bold text-[#6f5a4d]">{t.offline}</p>
          </div>
        ) : isLargeScreen && !isActive ? (
          <div className="flex min-h-[28rem] items-center justify-center rounded-lg border border-[#ead7b7] bg-[#fff7ed] p-6 text-center">
            <p className="max-w-sm text-lg font-black text-[#211713]">
              {t.mobileOnly}
            </p>
          </div>
        ) : (
          <div
            className={
              isActive
                ? "fixed inset-0 z-[70] flex touch-none select-none justify-center overscroll-none bg-[#211713]"
                : "relative overflow-hidden rounded-lg"
            }
          >
            {/* The width is capped so tablets do not play a harder game. */}
            <div
              ref={fieldRef}
              data-testid="game-field"
              className={`relative w-full scroll-mt-24 overflow-hidden bg-[#fff1dc] ${
                isActive ? "h-full max-w-[30rem]" : ""
              }`}
            >
              <div className="pizza-tablecloth absolute inset-x-0 bottom-0 h-20" />

              {game.items.map((item) => (
                <div
                  key={item.id}
                  className="absolute top-0 will-change-transform"
                  style={{
                    left: `${item.xRatio * 100}%`,
                    width: itemSize,
                    height: itemSize,
                    transform: `translate3d(-50%, ${item.y - itemSize / 2}px, 0) rotate(${(item.tilt * item.y) / 400}deg)`,
                  }}
                >
                  {item.isGolden && (
                    <span className="absolute -inset-2 rounded-full border-2 border-[#d97706] bg-[#f6c453]/60" />
                  )}
                  <Image
                    src={item.src}
                    alt=""
                    width={64}
                    height={64}
                    className="relative h-full w-full object-contain"
                    draggable={false}
                  />
                </div>
              ))}

              <div
                className="absolute"
                style={{
                  left: `${playerRatio * 100}%`,
                  bottom: catcherBottom,
                  width: catcherWidth,
                  height: catcherHeight,
                  marginLeft: -catcherWidth / 2,
                }}
              >
                <div ref={boxRef} className="h-full w-full origin-bottom">
                  <Image
                    src={boxImage}
                    alt={t.boxAlt}
                    width={480}
                    height={345}
                    priority
                    className="h-full w-full object-contain drop-shadow-md"
                    draggable={false}
                  />
                </div>
              </div>

              {game.effects.map((effect) => (
                <div
                  key={effect.id}
                  className="pointer-events-none absolute"
                  style={{ left: `${effect.xRatio * 100}%`, top: effect.y }}
                >
                  {effect.kind === "good" &&
                    [0, 60, 120, 180, 240, 300].map((angle) => (
                      <span
                        key={angle}
                        className="absolute"
                        style={{ transform: `rotate(${angle}deg)` }}
                      >
                        <span
                          className="pizza-spark absolute h-2 w-2 rounded-full bg-[#d97706]"
                          style={{ animationDuration: `${effectDurationMs}ms` }}
                        />
                      </span>
                    ))}
                  {effect.points !== 0 && (
                    <span
                      className={`absolute rounded-full px-3 py-1 text-base font-black shadow-md ${
                        effect.kind === "good"
                          ? "bg-[#f6c453] text-[#211713]"
                          : "bg-[#b91c1c] text-white"
                      }`}
                      style={{
                        animation: `pizza-score-pop ${effectDurationMs}ms ease-out forwards`,
                      }}
                    >
                      {effect.points > 0 ? `+${effect.points}` : effect.points}
                    </span>
                  )}
                </div>
              ))}

              <div
                ref={flashRef}
                className="pointer-events-none absolute inset-0 bg-[#b91c1c] opacity-0"
              />

              {/* Sits below the HUD, so capturing a drag never blocks a button. */}
              <div
                className="absolute inset-0 z-10"
                onPointerDown={(event) => {
                  if (phase === "playing") {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    followPointer(event);
                  }
                }}
                onPointerMove={followPointer}
              />

              {(phase === "countdown" || phase === "playing") && hud}

              {phase === "countdown" && countdown > 0 && (
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                  <span
                    key={countdown}
                    role="status"
                    className="pizza-countdown flex h-32 w-32 items-center justify-center rounded-full bg-[#b91c1c] text-7xl font-black text-white shadow-xl"
                  >
                    {countdown}
                  </span>
                </div>
              )}

              {phase === "idle" && startScreen}
              {phase === "register" && (
                <div className={inlineScreen}>
                  <PlayerForm
                    onStart={startGame}
                    onBack={() => setPhase("idle")}
                    labels={t}
                  />
                </div>
              )}
              {phase === "paused" && pauseScreen}
              {phase === "finished" && resultScreen}
            </div>
          </div>
        )}

        <ul className="mt-4 grid gap-3 text-sm text-[#5f4b3f] sm:grid-cols-3">
          {prizePlaces.map(({ place, label, medal }, index) => (
            <li
              key={place}
              className="flex items-center gap-3 rounded-lg bg-[#fff7ed] p-3"
            >
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-black text-[#211713] ${medal}`}
              >
                {index + 1}
              </span>
              <span>
                <span className="block font-black text-[#211713]">{t[label]}</span>
                {prizeLabel(place)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-6">
        <PublicLeaderboard
          refreshKey={leaderboardRefresh}
          labels={t}
          locale={locale}
        />
      </div>

      {isReviewOpen && (
        <ReviewModal
          reviewUrl={reviewUrl}
          onReview={saveHasReviewed}
          onClose={() => setIsReviewOpen(false)}
          labels={t}
        />
      )}
    </div>
  );
};

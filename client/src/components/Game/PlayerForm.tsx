"use client";

import { FormEvent, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { canonicalPhone, isValidName, isValidPhone, maxNameLength } from "@/lib/gamePlayer";
import { Player, readPlayer } from "./playerStore";

type PlayerFormProps = {
  onStart: (player: Player) => void;
  onBack: () => void;
  labels: {
    playerTitle: string;
    playerText: string;
    privacyText: string;
    name: string;
    phone: string;
    start: string;
    back: string;
    saveErrors: Readonly<{ invalidName: string; invalidPhone: string }>;
  };
};

const inputClass =
  "mt-1.5 h-12 w-full rounded-lg border border-[#b79f7c] bg-white px-3 text-base text-[#211713] outline-none focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/25 aria-[invalid=true]:border-[#b91c1c]";

export const PlayerForm = ({
  onStart,
  onBack,
  labels,
}: PlayerFormProps) => {
  // Only rendered after a tap, so local storage is safe to read here.
  const [name, setName] = useState(() => readPlayer()?.name || "");
  const [phone, setPhone] = useState(() => readPlayer()?.phone || "");
  const [showErrors, setShowErrors] = useState(false);
  const nameError = showErrors && !isValidName(name);
  const phoneError = showErrors && !isValidPhone(phone);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValidName(name) || !isValidPhone(phone)) {
      setShowErrors(true);
      return;
    }

    onStart({ name: name.trim(), phone: canonicalPhone(phone) });
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="w-full max-w-sm rounded-2xl bg-[#fff7ed] p-5 text-left text-[#211713]"
    >
      <h2 className="text-2xl font-black">{labels.playerTitle}</h2>
      <p className="mt-2 text-sm leading-6 text-[#5f4b3f]">
        {labels.playerText}
      </p>

      <label className="mt-4 block">
        <span className="text-sm font-bold">{labels.name}</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
          name="name"
          autoComplete="name"
          maxLength={maxNameLength}
          aria-invalid={nameError}
          aria-describedby={nameError ? "player-name-error" : undefined}
          required
        />
      </label>
      {nameError && (
        <p id="player-name-error" className="mt-1.5 text-sm font-bold text-[#b91c1c]">
          {labels.saveErrors.invalidName}
        </p>
      )}

      <label className="mt-4 block">
        <span className="text-sm font-bold">{labels.phone}</span>
        <input
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={inputClass}
          name="tel"
          type="tel"
          autoComplete="tel"
          maxLength={24}
          aria-invalid={phoneError}
          aria-describedby={phoneError ? "player-phone-error" : undefined}
          required
        />
      </label>
      {phoneError && (
        <p id="player-phone-error" className="mt-1.5 text-sm font-bold text-[#b91c1c]">
          {labels.saveErrors.invalidPhone}
        </p>
      )}
      <p className="mt-2 text-sm leading-5 text-[#5f4b3f]">{labels.privacyText}</p>

      <button
        type="submit"
        className="mt-5 flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-black uppercase text-white transition hover:bg-[#991b1b] active:scale-95"
      >
        <FaPlay aria-hidden="true" className="text-xs" />
        {labels.start}
      </button>
      <button
        type="button"
        onClick={onBack}
        className="mt-2 min-h-11 w-full rounded-full text-sm font-black text-[#5f4b3f] transition hover:text-[#211713]"
      >
        {labels.back}
      </button>
    </form>
  );
};

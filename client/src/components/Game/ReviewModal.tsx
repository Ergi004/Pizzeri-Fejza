"use client";

import { useEffect, useRef, useState } from "react";
import { FaStar, FaTimes } from "react-icons/fa";

// Matches the review-modal-out animation in globals.css.
const closeAnimationMs = 200;

type ReviewModalProps = {
  reviewUrl: string;
  onReview: () => void;
  onClose: () => void;
  labels: {
    reviewTitle: string;
    reviewText: string;
    leaveReview: string;
    maybeLater: string;
    close: string;
  };
};

export const ReviewModal = ({
  reviewUrl,
  onReview,
  onClose,
  labels,
}: ReviewModalProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeTimer = useRef(0);
  const [isClosing, setIsClosing] = useState(false);

  // Timed instead of waiting for "animationend": that event is not guaranteed,
  // and without it the pop-up would stay open for good.
  const close = () => {
    if (closeTimer.current) {
      return;
    }

    setIsClosing(true);
    closeTimer.current = window.setTimeout(() => {
      dialogRef.current?.close();
      onClose();
    }, closeAnimationMs);
  };

  useEffect(() => {
    const dialog = dialogRef.current;

    // A native modal dialog keeps focus inside and blocks the page behind it.
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(closeTimer.current);
      closeTimer.current = 0;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="review-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
      className={`review-modal m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl bg-[#fff7ed] p-0 text-center text-[#211713] shadow-2xl ${
        isClosing ? "review-modal-closing" : ""
      }`}
    >
      <div className="px-6 pb-5 pt-14">
        <div aria-hidden="true" className="flex justify-center gap-2 text-4xl text-[#e09b12]">
          {[0, 1, 2, 3, 4].map((star) => (
            <FaStar
              key={star}
              className="review-star"
              style={{ animationDelay: `${180 + star * 70}ms` }}
            />
          ))}
        </div>
        <h2 id="review-title" className="mt-6 text-2xl font-black leading-tight">
          {labels.reviewTitle}
        </h2>
        <p className="mt-3 leading-7 text-[#5f4b3f]">{labels.reviewText}</p>
        <a
          href={reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            onReview();
            close();
          }}
          className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-black uppercase text-white shadow-lg transition hover:bg-[#991b1b] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
        >
          {labels.leaveReview}
        </a>
        <button
          type="button"
          onClick={() => close()}
          className="mt-2 min-h-11 w-full rounded-full text-sm font-black text-[#5f4b3f] transition hover:text-[#211713]"
        >
          {labels.maybeLater}
        </button>
        <button
          type="button"
          onClick={close}
          aria-label={labels.close}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-lg text-[#5f4b3f] transition hover:bg-[#211713]/10 hover:text-[#211713] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b91c1c]"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
};

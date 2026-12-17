"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import styles from "../admin.module.css";

// Cloudflare Turnstile provides the visible verification widget. The custom
// status box mirrors its state, and the parent keeps the token in memory until
// it is submitted for server-side verification.
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  execute: (id: string) => void;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __turnstileReady?: Promise<TurnstileApi>;
  }
}

const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!window.__turnstileReady) {
    window.__turnstileReady = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
      s.onerror = () => {
        window.__turnstileReady = undefined;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(s);
    });
  }
  return window.__turnstileReady;
}

export type TurnstileHandle = { reset: () => void };

export default function TurnstileWidget({
  siteKey,
  onToken,
  handleRef,
}: {
  siteKey: string;
  onToken: (token: string) => void;
  handleRef: Ref<TurnstileHandle>;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const onTokenRef = useRef(onToken);

  useEffect(() => {
    onTokenRef.current = onToken;
  });

  useImperativeHandle(handleRef, () => ({
    reset() {
      // Used after a failed login (a token works once): get a fresh one automatically.
      onTokenRef.current("");
      const id = widgetId.current;
      if (id && window.turnstile) {
        window.turnstile.reset(id);
        window.turnstile.execute(id);
      }
    },
  }));

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !frame.current) return;
        const id = api.render(frame.current, {
          sitekey: siteKey,
          theme: "light",
          execution: "execute", // started by us (automatically on load, or by a click on retry)
          appearance: "always",
          callback: (token: string) => {
            onTokenRef.current(token);
          },
          "expired-callback": () => {
            onTokenRef.current("");
          },
          "timeout-callback": () => {},
          "error-callback": () => {
            onTokenRef.current("");
          },
        });
        widgetId.current = id;
        api.execute(id);
      })
      .catch(() => {
        if (cancelled) return;
        console.error("[TurnstileWidget] Could not load the verification widget.");
      });
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [siteKey]);

  return (
    <div ref={frame} className={styles.humanFrame} />
  );
}

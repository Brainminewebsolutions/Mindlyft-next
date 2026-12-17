"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import PasswordInput from "../(panel)/PasswordInput";
import { login } from "../_actions/auth";
import styles from "../admin.module.css";
import TurnstileWidget, { type TurnstileHandle } from "./TurnstileWidget";

export default function LoginForm({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const [state, formAction, pending] = useActionState(login, undefined);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const widget = useRef<TurnstileHandle>(null);

  // A Turnstile token works once. After any failed attempt, get a fresh one.
  useEffect(() => {
    if (state?.error) widget.current?.reset();
  }, [state]);

  return (
    <form action={formAction}>
      {state?.error && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="text"
          autoCapitalize="none"
          spellCheck={false}
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={styles.input}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="password">Password</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          value={password}
          onValueChange={setPassword}
        />
      </div>
      {turnstileSiteKey && (
        <>
          <TurnstileWidget siteKey={turnstileSiteKey} onToken={setToken} handleRef={widget} />
          <input type="hidden" name="cf-turnstile-response" value={token} />
        </>
      )}
      <button type="submit" className={styles.buttonPrimary} disabled={pending || (Boolean(turnstileSiteKey) && !token)} style={{ width: "100%", marginTop: 6 }}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

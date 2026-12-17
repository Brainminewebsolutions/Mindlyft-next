"use client";

import { useActionState, useState } from "react";
import { createFirstAdmin } from "../_actions/setup";
import PasswordInput from "../(panel)/PasswordInput";
import { MIN_PASSWORD_LENGTH } from "../_actions/validation";
import styles from "../admin.module.css";

export default function SetupForm({ tokenConfigured }: { tokenConfigured: boolean }) {
  const [state, formAction, pending] = useActionState(createFirstAdmin, undefined);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [setupToken, setSetupToken] = useState("");

  if (!tokenConfigured) {
    return (
      <p className={styles.error} role="alert">
        Admin setup is locked until the server owner configures ADMIN_SETUP_TOKEN.
      </p>
    );
  }

  return (
    <form action={formAction}>
      {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="full_name">Full name</label>
        <input id="full_name" name="full_name" autoComplete="name" required maxLength={100} className={styles.input} />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">Admin email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={190} className={styles.input} />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="password">Password</label>
        <PasswordInput id="password" name="password" autoComplete="new-password" required value={password} onValueChange={setPassword} />
        <small className={styles.muted}>At least {MIN_PASSWORD_LENGTH} characters; use three character types.</small>
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="confirm">Confirm password</label>
        <PasswordInput id="confirm" name="confirm" autoComplete="new-password" required value={confirmation} onValueChange={setConfirmation} />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="setup_token">One-time setup token</label>
        <PasswordInput id="setup_token" name="setup_token" autoComplete="off" required value={setupToken} onValueChange={setSetupToken} />
      </div>
      <button type="submit" className={styles.buttonPrimary} disabled={pending} style={{ width: "100%" }}>
        {pending ? "Creating admin…" : "Create admin account"}
      </button>
    </form>
  );
}

import { redirect } from "next/navigation";
import { getCurrentStaff } from "@/lib/auth";
import { describeDbError } from "@/lib/db";
import LoginForm from "./LoginForm";
import { turnstileSiteKey } from "@/lib/turnstile";
import styles from "../admin.module.css";

export default async function AdminLoginPage() {
  let signedIn = false;
  let databaseError = "";
  try {
    signedIn = Boolean(await getCurrentStaff());
  } catch (error) {
    databaseError = describeDbError(error);
  }
  if (signedIn) redirect("/admin/");

  return (
    <div className={styles.loginWrap}>
      <div className={`${styles.card} ${styles.loginCard}`}>
        <div className={styles.loginLogo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-header.png" alt="MindLyft AI" width={213} height={71} />
          <span className={styles.brandSub}>Website admin</span>
        </div>
        <div className={styles.loginBody}>
          {databaseError && <p className={styles.error} role="alert">Admin database unavailable: {databaseError}</p>}
          <LoginForm turnstileSiteKey={turnstileSiteKey()} />
          <p className={styles.muted} style={{ marginTop: 16, textAlign: "center" }}>
            Need a new admin account? <a href="/admin/setup/">Create admin account</a>
          </p>
        </div>
      </div>
    </div>
  );
}

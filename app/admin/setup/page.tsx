import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentStaff } from "@/lib/auth";
import { describeDbError } from "@/lib/db";
import SetupForm from "./SetupForm";
import styles from "../admin.module.css";

export default async function AdminSetupPage() {
  let signedIn = false;
  let setupError = "";
  try {
    signedIn = Boolean(await getCurrentStaff());
  } catch (error) {
    setupError = describeDbError(error);
  }
  if (signedIn) redirect("/admin/");

  return (
    <div className={styles.loginWrap}>
      <div className={`${styles.card} ${styles.loginCard}`}>
        <div className={styles.loginLogo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-header.png" alt="MindLyft AI" width={213} height={71} />
          <span className={styles.brandSub}>Create admin account</span>
        </div>
        <div className={styles.loginBody}>
          {setupError ? (
            <p className={styles.error} role="alert">Could not check admin setup: {setupError}</p>
          ) : (
            <>
              <p className={styles.pageIntro} style={{ marginBottom: 18 }}>
                Create an administrator account. This requires the server setup token (ADMIN_SETUP_TOKEN) configured in .env.local.
              </p>
              <SetupForm tokenConfigured={Boolean(process.env.ADMIN_SETUP_TOKEN)} />
            </>
          )}
          <p className={styles.muted} style={{ marginTop: 16, textAlign: "center" }}>
            Already have an account? <Link href="/admin/login/">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

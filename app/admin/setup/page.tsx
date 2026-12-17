import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentStaff } from "@/lib/auth";
import { count, describeDbError } from "@/lib/db";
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
  let alreadySetup = false;
  if (!setupError) {
    try {
      alreadySetup = (await count("SELECT COUNT(*) AS n FROM users")) > 0;
    } catch (error) {
      setupError = describeDbError(error);
    }
  }
  if (alreadySetup) redirect("/admin/login/");

  return (
    <div className={styles.loginWrap}>
      <div className={`${styles.card} ${styles.loginCard}`}>
        <div className={styles.loginLogo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-header.png" alt="MindLyft AI" width={213} height={71} />
          <span className={styles.brandSub}>Secure admin setup</span>
        </div>
        <div className={styles.loginBody}>
          {setupError ? (
            <p className={styles.error} role="alert">Could not check admin setup: {setupError}</p>
          ) : (
            <>
              <p className={styles.pageIntro} style={{ marginBottom: 18 }}>
                Create the first administrator. This one-time setup requires the server token configured by the site owner.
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

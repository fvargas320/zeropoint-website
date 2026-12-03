import Image from "next/image";
import appIcon from "@/assets/images/app-icon.webp";
import styles from "./app-identity.module.css";

/** The app as the stores show it: icon, name and where it runs. No rating
    (owner's rule for this page). */
export function AppIdentity({ className }: { className?: string }) {
  return (
    <div className={[styles.id, className].filter(Boolean).join(" ")}>
      <Image src={appIcon} alt="" width={64} height={64} className={styles.icon} />
      <p>
        <b>ZeroPoint</b>
        <span>Free on iPhone and Android</span>
      </p>
    </div>
  );
}

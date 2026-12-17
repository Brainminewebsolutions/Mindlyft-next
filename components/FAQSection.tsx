import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import styles from "@/components/FAQSection.module.css";

export interface FAQEntry {
  question: string;
  answer: ReactNode;
}

type FAQAction = {
  label: string;
  icon?: ReactNode;
} & (
  | { href: string; onClick?: never }
  | { href?: never; onClick: () => void }
);

interface FAQSectionProps {
  items: readonly FAQEntry[];
  id?: string;
  title?: string;
  description?: ReactNode;
  action?: FAQAction;
  name?: string;
  className?: string;
  style?: CSSProperties;
  dataSpy?: boolean;
}

export default function FAQSection({
  items,
  id,
  title = "Frequently Asked Questions",
  description,
  action,
  name = "site-faq",
  className = "",
  style,
  dataSpy = false,
}: FAQSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      data-spy={dataSpy ? "" : undefined}
      className={`${styles.section} ${className}`}
      style={style}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.rule} aria-hidden="true" />
          {description && <p className={styles.description}>{description}</p>}
        </header>

        <div className={styles.list}>
          {items.map((item) => (
            <details key={item.question} className={styles.item} name={name}>
              <summary className={styles.summary}>
                <h3 className={styles.question}>{item.question}</h3>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>{item.answer}</div>
            </details>
          ))}
        </div>

        {action && (
          <div className={styles.actionWrap}>
            {action.href ? (
              <Link href={action.href} className={styles.action}>
                {action.label}
                {action.icon}
              </Link>
            ) : (
              <button
                type="button"
                onClick={action.onClick}
                className={styles.action}
              >
                {action.label}
                {action.icon}
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
}

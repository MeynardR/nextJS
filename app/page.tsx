import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main} role="main" aria-label="Main content">
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={37}
          priority
          fetchPriority="high"
        />
        <section className={styles.intro} aria-labelledby="intro-heading">
          <h1 id="intro-heading">To get started, edit the page.tsx file.</h1>
          <p>
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Browse Next.js templates on Vercel"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Next.js Learning center"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </section>
        <nav className={styles.ctas} aria-label="Primary navigation">
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Deploy your Next.js app now on Vercel"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read Next.js documentation"
          >
            Documentation
          </a>
        </nav>
      </main>
    </div>
  );
}

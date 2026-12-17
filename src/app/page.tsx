import Image from "next/image";
import Link from "next/link";
import { now, profile } from "../content/portfolio";

export default function Home() {
  return (
    <main className="home-page">
      <div className="introduction">
        <div className="portrait-column">
          {profile.portrait ? (
            <div className="portrait-frame">
              <Image className="portrait" src={profile.portrait} alt={profile.name} width={270} height={354} unoptimized priority />
            </div>
          ) : (
            <div className="portrait-placeholder" role="img" aria-label="AL — Amir Lajevardi's initials, a placeholder for his portrait">
              <span className="portrait-initials" aria-hidden="true">AL</span>
              <span className="portrait-caption" aria-hidden="true">Amir Lajevardi<br /><span>London, UK</span></span>
            </div>
          )}
        </div>

        <div className="introduction-copy">
          <nav className="personal-links" aria-label="Contact and résumé">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <Link href="/interactive">old website</Link>
          </nav>
          <h1>My name is Amir.</h1>
          <p>I’m an enthusiast in research and machine learning.</p>
          <p>I recently won at ETHGlobal.</p>
          <ul className="now" aria-label="What I’m working on now">
            {now.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

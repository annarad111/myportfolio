import Link from 'next/link';
import type { Metadata } from 'next';
import ProjectMedia from '@/components/ProjectMedia';
import {projects} from '@/lib/showcase';
import styles from '@/components/FreelancePortfolio.module.css';
export const metadata: Metadata = { title: 'Aurora — Product case study | Ana Rădulescu', description: 'A hotel revenue workspace: from signal to evidence, scenario and decision.' };
const features = [
['Morning Briefing','Ranked signals and investigations for relevant dates.'],
['Chat + Insight Trail','Follow progress and ask follow-up questions in one thread.'],
['Evidence + Explore','Inspect the data and chart behind a figure.'],
['Property Overview','Review rooms, events and historical performance.'],
['What-if','Test pace recovery, rate changes and channel shifts.'],
['Decisions','Record an action with priority, status and due date.']
];
export default function AuroraCaseStudy(){return <main className={styles.site}>
<header className={styles.header}><Link href="/">← Ana / Selected work</Link><a className={styles.navCta} href="https://aurora.radulescuana111.workers.dev/">Open live demo ↗</a></header>
<section className={styles.section}><p className={styles.eyebrow}>Product case study / Juyo frontend assessment / 2026</p><h1>Aurora.<br/><em>Revenue, with clarity.</em></h1><p className={styles.lead}>A revenue workspace for hotel teams: investigate performance, verify figures and record what to do next.</p><p>One-day assessment prototype · Fictional demo property · Product research, design and engineering</p><a className={styles.primary} href="https://aurora.radulescuana111.workers.dev/">Explore live demo ↗</a></section>
<ProjectMedia project={projects.find(p=>p.slug==='aurora')!}/>
<section className={styles.work}><p className={styles.eyebrow}>01 / Discovery</p><h2>From signal to action.</h2><p className={styles.lead}>Revenue managers need to know what changed, why it changed and what to do about it. Research covered occupancy, ADR, RevPAR, booking pace and channel costs, alongside a review of Kassandra, Power BI, Tableau, IDeaS and Anaplan.</p><div className={styles.serviceGrid}>{[['Signal','What changed?'],['Analysis','What caused it?'],['Follow-up','What can we do?']].map(([a,b])=><article className={styles.service} key={a}><h3>{a}</h3><p>{b}</p></article>)}</div></section>
<section className={styles.section}><p className={styles.eyebrow}>02 / Cognitive Clarity Design System</p><h2>Evidence in the flow.</h2><p className={styles.lead}>Quiet surfaces, readable typography, tabular figures, clear action hierarchy and labelled status colours help users scan, investigate and act.</p><div className={styles.serviceGrid}>{features.map(([a,b])=><article className={styles.service} key={a}><h3>{a}</h3><p>{b}</p></article>)}</div></section>
<section className={styles.work}><p className={styles.eyebrow}>03 / Demo investigation · fictional data</p><h2>€33,917 below target.</h2><p className={styles.lead}>The fictional Hotel Sablon, Brussels (111 rooms), shows a revenue shortfall for 1–17 November 2026. A revenue bridge explains volume, mix and price; MICE accounts for 83% of the volume effect. A what-if simulator tests recovery assumptions, and Decisions records the next step. These are demo figures, not real client outcomes.</p></section>
<section className={styles.section}><p className={styles.eyebrow}>04 / Engineering</p><h2>One registry. Two clients.</h2><p className={styles.lead}>React and TypeScript frontend, Cloudflare Worker and D1 backend. Typed SSE streams progress, figures, charts and follow-ups. A shared validated tool registry provides deterministic analytics to the browser and read-only MCP clients via Streamable HTTP.</p><p><strong>398 tests passed</strong>, plus TypeScript and production build, as reported in the assessment at revision de310ac.</p><a className={styles.textLink} href="https://github.com/annarad111/aurora-ai">Source code & setup ↗</a></section>
<section className={styles.section}><p className={styles.eyebrow}>05 / Roadmap</p><h2>From demo to pilot.</h2><p>Before a real-data pilot: add authentication, property permissions and isolated workspaces. Clarify comparison periods and test onboarding with 5–8 revenue managers. PMS/RMS integrations, portfolio views and proactive workflows are conditional future work, not implemented features.</p><Link className={styles.secondary} href="/#work">← Back to selected work</Link></section>
</main>}

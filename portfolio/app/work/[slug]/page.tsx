import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import styles from '@/components/FreelancePortfolio.module.css';
import ProjectMedia from '@/components/ProjectMedia';
import {projects} from '@/lib/showcase';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.filter(p=>p.slug!=='aurora').map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params; const p=projects.find(x=>x.slug===slug);return p?{title:p.name+' — Case study | Ana Rădulescu',description:p.description}:{};}
export default async function ProjectPage({params}:Props){
  const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();
  return <main className={styles.site}>
    <header className={styles.header}><Link href="/#work">← Ana / Selected work</Link><Link href="/#contact" className={styles.navCta}>Start a project ↗</Link></header>
    <section className={styles.section}><p className={styles.eyebrow}>{p.type}</p><h1>{p.name}</h1><p className={styles.lead}>{p.description}</p><p>{p.stack}</p>{p.href && <a className={styles.primary} href={p.href} target="_blank" rel="noopener noreferrer">Explore project ↗</a>}</section>
    <ProjectMedia project={p}/>
    <section className={styles.work}><p className={styles.eyebrow}>Project breakdown</p><h2>From idea to <em>execution.</em></h2><div className={styles.serviceGrid}>{[['Challenge',p.challenge],['Solution',p.solution],['My contribution',p.role]].map(([title,description])=><article key={title} className={styles.service}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className={styles.section}><p className={styles.eyebrow}>Key features</p><h2>What I built.</h2><div className={styles.featureGrid}>{p.features.map(f=><div key={f}>{f}</div>)}</div><Link className={styles.secondary} href="/#work">← Back to selected work</Link></section>
    <section className={styles.contact}><h2>Have an idea of your own?</h2><p>Let's talk about your next website or digital product.</p><Link className={styles.primary} href="/#contact">Start a project ↗</Link></section>
  </main>;
}

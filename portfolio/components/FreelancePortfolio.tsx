import Link from 'next/link';
import styles from './FreelancePortfolio.module.css';
import {projects, showcaseUrl, showcaseVideo} from '@/lib/showcase';
import VideoPreview from './VideoPreview';
import ContactForm from './ContactForm';
import Multiverse from './Multiverse';
import {existsSync} from 'node:fs';
import {join} from 'node:path';

const services = [
  { title: 'Websites & landing pages', price: 'Custom quote', description: 'A distinctive online presence for your business, designed to turn visitors into enquiries.', items: ['Custom design & responsive development', 'Contact forms, CMS & launch support', 'SEO foundations & performance'] },
  { title: 'Creative & interactive web', price: 'Custom quote', description: 'Memorable digital experiences that bring your brand and story to life.', items: ['Art direction & visual storytelling', 'Motion, interactive UI & 3D concepts', 'Campaign microsites & branded experiences'] },
  { title: 'Digital products & AI', price: 'Custom quote', description: 'Turn your product idea into a usable web application or add intelligent features to an existing one.', items: ['React / Next.js product development', 'API, authentication & AI integrations', 'Prototypes, MVPs & agency partnerships'] },
];

const email = 'radulescuana111@gmail.com';


export default function FreelancePortfolio() {
  return (
    <div className={styles.site}>
      <a className={styles.skip} href="#main">Skip to content</a>
      <header className={styles.header}>
        <a href="#" className={styles.brand}>ANA<span>✳</span><small>Independent creative developer</small></a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><Link href="/engineering">Engineering</Link>
        </nav>
        <a className={styles.navCta} href="#contact">Let's talk ↗</a>
      </header>
      <main id="main">
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}><span className={styles.dot}/> Available for freelance · Romania / Worldwide</p>
            <h1>Beautiful websites.<br/>Intelligent <em>products.</em></h1>
            <p className={styles.lead}>I design and build distinctive websites, interactive experiences and AI-powered products for ambitious businesses, founders and creative teams.</p>
            <div className={styles.actions}><a className={styles.primary} href="#contact">Start a project ↗</a><a className={styles.secondary} href="#work">Explore my work ↓</a></div>
          </div>
          <div className={styles.art} aria-hidden="true">
            <Multiverse available={existsSync(join(process.cwd(),'public/multiverse/christmas-cottage.glb'))}/>
            <span className={styles.artTop}>ART × TECHNOLOGY</span><span className={styles.artBottom}>FORM / FUNCTION / FEELING</span>
          </div>
          <div className={styles.proof}><span><strong>5+</strong> years in development</span><span><strong>01</strong> partner from idea to launch</span><span><strong>Art + code</strong> design-led engineering</span></div>
        </section>
        <section id="services" className={styles.section}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>01 / What I do</p><h2>Make your next<br/><em>idea real.</em></h2><p>From a first website to a more ambitious digital product, I bring design and development together in one collaboration.</p></div>
          <div className={styles.serviceGrid}>{services.map((s,i)=><article className={styles.service} key={s.title}><span className={styles.eyebrow}>0{i+1} / SERVICE</span><h3>{s.title}</h3><p>{s.description}</p><ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul><strong>{s.price}</strong><a href="#contact" className={styles.textLink}>Request a quote ↗</a></article>)}</div>
          <p className={styles.note}>Every project is individually scoped. Deliverables, timeline and costs are agreed before work begins. Ongoing support and agency collaborations are also available.</p>
        </section>
        <section id="work" className={styles.work}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>02 / Selected work</p><h2>Ideas into<br/><em>experiences.</em></h2><p>A mix of client work and independent products, spanning design, engineering and creative technology.</p></div>
          <div className={styles.projectGrid}>{projects.map((p,i)=><article key={p.name} className={styles.project} data-project={p.slug}><div className={styles.projectStage}><div className={styles.stageLabel}><span>0{i+1} / SELECTED WORK</span><span>{p.slug==='cookbuddy'?'MOBILE APP':p.slug==='meteors-rockets'?'GAMEPLAY':'DIGITAL EXPERIENCE'}</span></div><div className={styles.projectOrbit} aria-hidden="true"><i/><i/><b>✳</b></div><div className={styles.projectCover}>{showcaseVideo(p) ? <VideoPreview src={showcaseVideo(p)!} poster={p.cover && showcaseUrl(p.cover.file)} label={p.name+' video preview'}/> : (p.cover && showcaseUrl(p.cover.file) ? <img src={showcaseUrl(p.cover.file)} alt={p.cover.caption} loading="lazy" decoding="async" className={p.slug==='cookbuddy'?styles.mobileCover:undefined}/> : <div className={styles[p.theme]} aria-hidden="true"><span>{p.mark}</span><small>{p.name} / Project identity</small></div>)}</div></div><div className={styles.projectInfo}><p className={styles.eyebrow}>{p.type}</p><h3>{p.name}</h3><p>{p.description}</p><small>{p.stack}</small>{p.href && <a className={styles.textLink} href={p.href} target="_blank" rel="noopener noreferrer">Visit live website ↗</a>}<Link className={styles.textLink} href={'/work/'+p.slug}>Read case study ↗</Link></div></article>)}</div>
          <Link className={styles.secondary} href="/engineering">View technical portfolio & experience ↗</Link>
        </section>
        <section id="about" className={styles.section}>
          <div className={styles.about}><div><p className={styles.eyebrow}>03 / About me</p><h2>Artist at heart.<br/><em>Engineer by craft.</em></h2></div><div><p>I'm Ana-Maria Rădulescu, an independent creative developer with over five years of professional frontend experience, a degree in Visual Arts and a background in running my own business.</p><p>I understand both the creative side of building a brand and the technical side of shipping a product. I work directly with business owners, founders and agencies, from design concepts to implementation and launch.</p><Link className={styles.textLink} href="/engineering">Technical background & CV ↗</Link></div></div>
          <div className={styles.aboutUniverse}><div><p className={styles.eyebrow}>ART × CODE / ONE CREATIVE MIND</p><h3>Different worlds.<br/>One imagination.</h3></div><div className={styles.labGraphic} aria-hidden="true"><i/><i/><i/><span>✳</span></div></div><div className={styles.process}>{['Discover — goals, audience & scope','Design — direction & feedback','Build — development & testing','Launch — handover & support'].map((step,i)=><div key={step}><span>0{i+1}</span><p>{step}</p></div>)}</div>
        </section>
        <section id="contact" className={styles.contact}>
          <div className={styles.contactIntro}><p className={styles.eyebrow}>04 / Start a conversation</p><h2>Let's make<br/><em>something good.</em></h2><p>Tell me a little about your business, your idea, your budget and your ideal launch date. We can figure out the right next step together.</p><a className={styles.email} href={'mailto:' + email}>{email}</a></div><ContactForm/>
        </section>
      </main>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Ana-Maria Rădulescu</span><div><a href="https://linkedin.com/in/radulescu-ana">LinkedIn ↗</a><a href="https://github.com/annarad111">GitHub ↗</a><Link href="/engineering">Engineering portfolio ↗</Link></div></footer>
    </div>
  );
}

import Link from 'next/link';
import styles from './FreelancePortfolio.module.css';

const services = [
  { title: 'Websites & landing pages', price: 'From €450', description: 'A distinctive online presence for your business, designed to turn visitors into enquiries.', items: ['Custom design & responsive development', 'Contact forms, CMS & launch support', 'SEO foundations & performance'] },
  { title: 'Creative & interactive web', price: 'From €1,200', description: 'Memorable digital experiences that bring your brand and story to life.', items: ['Art direction & visual storytelling', 'Motion, interactive UI & 3D concepts', 'Campaign microsites & branded experiences'] },
  { title: 'Digital products & AI', price: 'Custom quote', description: 'Turn your product idea into a usable web application or add intelligent features to an existing one.', items: ['React / Next.js product development', 'API, authentication & AI integrations', 'Prototypes, MVPs & agency partnerships'] },
];

const projects = [
  { name: 'Aurora', type: 'Product case study / Frontend assessment', description: 'A hotel revenue workspace built in one day: investigate performance, verify evidence, simulate scenarios and record decisions using fictional hotel data.', mark: 'A', theme: 'purple', stack: 'React · TypeScript · Cloudflare Workers · D1 · SSE · MCP', href: 'https://aurora.radulescuana111.workers.dev/', caseStudy: '/work/aurora' },
  { name: 'Elada Gold', type: 'Client project / Real estate', description: 'A real estate website for Romanian buyers exploring Halkidiki, Greece. Brand identity, responsive design and a structured property enquiry flow.', mark: 'EG', theme: 'gold', stack: 'Next.js · Figma · Branding' },
  { name: 'Once Upon a Wonder', type: 'Independent studio / In development', description: 'Personalised digital gifts and interactive stories, combining game development, creative direction and reusable experience architecture.', mark: '✳', theme: 'purple', stack: 'Interactive experiences · 3D · Storytelling' },
  { name: 'Friend in a Pocket', type: 'Independent product / AI', description: 'A personal growth web app with an AI conversational assistant and real-time interaction.', mark: '✺', theme: 'green', stack: 'Next.js · Zustand · AI', href: 'https://friend-in-a-pocket.vercel.app/' },
  { name: 'CookBuddy', type: 'Independent product / In development', description: 'A mobile-first meal planning and recipe app with AI recipe import, shopping lists, pantry and shared cooking workflows.', mark: 'CB', theme: 'orange', stack: 'Expo · React Native · Supabase' },
];

const email = 'radulescuana111@gmail.com';
const inquiry = 'mailto:' + email + '?subject=' + encodeURIComponent('Project enquiry — Ana Rădulescu');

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
            <div className={styles.orbit}/><div className={styles.orbit2}/><div className={styles.sculpture}>✳</div>
            <span className={styles.artTop}>ART × TECHNOLOGY</span><span className={styles.artBottom}>FORM / FUNCTION / FEELING</span>
          </div>
          <div className={styles.proof}><span><strong>5+</strong> years in development</span><span><strong>01</strong> partner from idea to launch</span><span><strong>Art + code</strong> design-led engineering</span></div>
        </section>
        <section id="services" className={styles.section}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>01 / What I do</p><h2>Make your next<br/><em>idea real.</em></h2><p>From a first website to a more ambitious digital product, I bring design and development together in one collaboration.</p></div>
          <div className={styles.serviceGrid}>{services.map((s,i)=><article className={styles.service} key={s.title}><span className={styles.eyebrow}>0{i+1} / SERVICE</span><h3>{s.title}</h3><p>{s.description}</p><ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul><strong>{s.price}</strong><a href={inquiry + '&body=' + encodeURIComponent('Hi Ana, I am interested in ' + s.title + '.')} className={styles.textLink}>Request a quote ↗</a></article>)}</div>
          <p className={styles.note}>Indicative starting prices in EUR. Final scope, timeline, taxes and third-party costs are agreed before work begins. Ongoing support and agency collaborations are also available.</p>
        </section>
        <section id="work" className={styles.work}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>02 / Selected work</p><h2>Ideas into<br/><em>experiences.</em></h2><p>A mix of client work and independent products, spanning design, engineering and creative technology.</p></div>
          <div className={styles.projectGrid}>{projects.map(p=><article key={p.name} className={styles.project}><div className={styles[p.theme]} aria-hidden="true"><span>{p.mark}</span><small>{p.name} / Project identity</small></div><p className={styles.eyebrow}>{p.type}</p><h3>{p.name}</h3><p>{p.description}</p><small>{p.stack}</small>{p.href && <a className={styles.textLink} href={p.href} target="_blank" rel="noopener noreferrer">Explore project ↗</a>}{'caseStudy' in p && p.caseStudy && <Link className={styles.textLink} href={p.caseStudy}>Read case study ↗</Link>}</article>)}</div>
          <Link className={styles.secondary} href="/engineering">View technical portfolio & experience ↗</Link>
        </section>
        <section id="about" className={styles.section}>
          <div className={styles.about}><div><p className={styles.eyebrow}>03 / About me</p><h2>Artist at heart.<br/><em>Engineer by craft.</em></h2></div><div><p>I'm Ana-Maria Rădulescu, an independent creative developer with over five years of professional frontend experience, a degree in Visual Arts and a background in running my own business.</p><p>I understand both the creative side of building a brand and the technical side of shipping a product. I work directly with business owners, founders and agencies, from design concepts to implementation and launch.</p><Link className={styles.textLink} href="/engineering">Technical background & CV ↗</Link></div></div>
          <div className={styles.process}>{['Discover — goals, audience & scope','Design — direction & feedback','Build — development & testing','Launch — handover & support'].map((step,i)=><div key={step}><span>0{i+1}</span><p>{step}</p></div>)}</div>
        </section>
        <section id="contact" className={styles.contact}>
          <p className={styles.eyebrow}>04 / Start a conversation</p><h2>Let's make<br/><em>something good.</em></h2><p>Tell me a little about your business, your idea, your budget and your ideal launch date. We can figure out the right next step together.</p><a className={styles.primary} href={inquiry}>Tell me about your project ↗</a><a className={styles.email} href={'mailto:' + email}>{email}</a>
        </section>
      </main>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Ana-Maria Rădulescu</span><div><a href="https://linkedin.com/in/radulescu-ana">LinkedIn ↗</a><a href="https://github.com/annarad111">GitHub ↗</a><Link href="/engineering">Engineering portfolio ↗</Link></div></footer>
    </div>
  );
}

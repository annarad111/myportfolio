import { ShowcaseProject, showcaseUrl, showcaseVideo } from '@/lib/showcase';
import styles from './FreelancePortfolio.module.css';

export default function ProjectMedia({project}:{project:ShowcaseProject}){
  const video=showcaseVideo(project);
  const images=project.images.flatMap(item=>{const src=showcaseUrl(item.file);return src?[{...item,src}]:[]});
  if(!video && !images.length) return null;
  return <section className={styles.section} aria-label="Project showcase">
    <p className={styles.eyebrow}>Project showcase</p><h2>See it in <em>action.</em></h2>
    {video && <figure className={styles.demoFigure}><video className={styles.demoVideo} controls playsInline preload="metadata" poster={project.cover && showcaseUrl(project.cover.file)} aria-label={project.name+' product demonstration'}><source src={video} type="video/mp4"/>Your browser does not support video playback.</video><a className={styles.textLink} href={video} target="_blank" rel="noopener noreferrer">Open video directly ↗</a><figcaption>{project.slug==='once-upon-a-wonder'?'Development gameplay preview':'Recorded product demonstration'}</figcaption></figure>}
    <div className={styles.gallery}>{images.map(item=><figure key={item.file}><a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={'Open image: '+item.caption}><img loading="lazy" decoding="async" src={item.src} alt={item.caption}/></a><figcaption>{item.caption}</figcaption></figure>)}</div>
  </section>;
}

import Image from 'next/image'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { PortfolioSection } from '@/components/portfolio-section'
import { ContactForm } from '@/components/contact-form'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'

const portraitUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/portrait_formal_reference_style.png-NMeBrkt0MMNyrzEQLqCYXk2yazut11.webp'
const email = 'tamilmarantwebdep@gmail.com'
const basePath = process.env.GITHUB_PAGES === 'true' ? '/portfoliobio' : ''

export default async function Page() {
  const entries = (await cms.getEntries('portfolio'))
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
  const sections = Object.fromEntries(entries.map((entry) => [entry.data.section, entry]))
  const projectBlocks = sections.projects?.body
    .split(/^###\s+/m)
    .filter(Boolean)
    .map((block) => {
      const [title, ...content] = block.split('\n')
      return { title: title.trim(), content: content.join('\n').trim() }
    }) ?? []

  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a aria-label="Tamilmaran Tinojan home" className="wordmark" href="#home">
          TT<span>.</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="header-cta" href={`mailto:${email}`}>Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
      </header>

      <section aria-labelledby="hero-title" className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> FULL-STACK DEVELOPER <span className="eyebrow-rule" /> VAVUNIYA, LK</p>
          <h1 id="hero-title">I build things<br />that <span>work</span> for people.</h1>
          <p className="hero-description">Full-stack developer focused on practical web products, business systems, and cloud-ready software.</p>
          <div className="hero-links">
            <a className="button-primary" href="#projects">Explore my work <ArrowDownRight aria-hidden="true" size={17} /></a>
            <a className="cv-link" href={`${basePath}/tamilmaran-tinojan-cv.pdf`} rel="noreferrer" target="_blank">View my CV <ArrowUpRight aria-hidden="true" size={16} /></a>
          </div>
          <div className="hero-location"><MapPin aria-hidden="true" size={15} /> Vavuniya, Sri Lanka <span>·</span> Available for freelance</div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <Image alt="Tamilmaran Tinojan in a dark suit against a bright blue background" className="portrait-image" src={portraitUrl} width={1368} height={1824} priority unoptimized />
          </div>
          <div className="portrait-caption"><span>OPEN TO OPPORTUNITIES</span><span className="caption-indicator" /></div>
          <div className="portrait-stamp">TINOJAN<br /><span>2026 / DEV</span></div>
        </div>
        <a aria-label="Scroll to about section" className="scroll-cue" href="#about"><ArrowDown aria-hidden="true" size={16} /></a>
      </section>

      <section className="intro-band" id="about">
        <div className="intro-label">A LITTLE ABOUT ME</div>
        {sections.about && <PortfolioSection entry={sections.about} id="about-copy"  />}
      </section>

      <section aria-label="Selected work" className="projects-section" id="projects">
        <div className="section-kicker">SELECTED WORK</div>
        <div className="projects-intro">
          <h2>Projects built to solve real problems.</h2>
          <p>A selection of products and tools I&apos;ve worked on.</p>
        </div>
        <div className="projects-grid">
          {projectBlocks.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-card-top"><ArrowUpRight aria-hidden="true" size={18} /></div>
              <h3>{project.title}</h3>
              <Content markdown={project.content} className="project-content" />
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Professional profile" className="journey-section" id="journey">
        <div className="journey-header"><div className="section-kicker">THE JOURNEY</div><p>Learning, building, and showing up.</p></div>
        <div className="journey-grid">
          {sections.education && <PortfolioSection entry={sections.education} id="education" />}
          {sections.experience && <PortfolioSection entry={sections.experience} id="experience" />}
          {sections.skills && <PortfolioSection entry={sections.skills} id="skills" />}
          {sections.certifications && <PortfolioSection entry={sections.certifications} id="certifications" />}
          {sections.languages && <PortfolioSection entry={sections.languages} id="languages" />}
          {sections.research && <PortfolioSection entry={sections.research} id="research" />}
        </div>
      </section>

      <section aria-labelledby="contact-title" className="contact-section" id="contact">
        <div className="section-kicker">GET IN TOUCH</div>
        <div className="contact-layout">
          <div className="contact-copy">
            <h2 id="contact-title">Have a good<br />problem to solve?</h2>
            <p>Let&apos;s talk about your next idea, a freelance project, or a chance to build something useful together.</p>
            <a className="contact-email" href={`mailto:${email}`}>{email} <ArrowUpRight aria-hidden="true" size={18} /></a>
            <p className="contact-phone"><a href="tel:+94763032542">+94 76 303 2542</a></p>
            <div className="social-links">
              <a href="https://github.com/tinojanwebdev" target="_blank" rel="noreferrer"><ArrowUpRight aria-hidden="true" size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/tamilmaran-tinojan-6713802b4" target="_blank" rel="noreferrer"><ArrowUpRight aria-hidden="true" size={17} /> LinkedIn</a>
            </div>
          </div>
          <ContactForm />
          <div className="map-panel">
            <iframe allowFullScreen title="Map showing Vavuniya, Sri Lanka" loading="lazy" src="https://maps.google.com/maps?q=Vavuniya%2C%20Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed" />
            <a className="map-label" href="https://www.openstreetmap.org/?mlat=8.75&mlon=80.50#map=13/8.75/80.50" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" size={15} /> Vavuniya, Sri Lanka <ArrowUpRight aria-hidden="true" size={14} /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer"><a aria-label="Back to top" className="wordmark" href="#home">TT<span>.</span></a><p>Built with care in Vavuniya, Sri Lanka.</p><span>© {new Date().getFullYear()} Tamilmaran Tinojan</span></footer>
    </main>
  )
}

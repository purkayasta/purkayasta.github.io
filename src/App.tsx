import { siGithub, siHashnode, siMedium } from 'simple-icons'
import { useEffect } from 'react'
import { StackIcon } from './components/StackIcon'
import { certifications, contact, education, experience, languages, profile, projects, publication, skills, writing } from './data/portfolio'

const Arrow = () => <span aria-hidden="true">↗</span>

const socialIcons = { GitHub: siGithub, Hashnode: siHashnode, Medium: siMedium }

function SocialIcon({ name }: { name: keyof typeof socialIcons | 'LinkedIn' | 'Email' }) {
  if (name === 'Email') return <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>
  if (name === 'LinkedIn') return <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3v12h-3ZM9 9h3v1.6c.7-1.1 1.8-1.9 3.6-1.9 3 0 4.4 1.9 4.4 5.2V21h-3v-6.5c0-1.9-.6-2.9-2-2.9-1.8 0-3 1.2-3 3.3V21H9Z" /></svg>
  return <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={socialIcons[name].path} /></svg>
}

function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.stack-row, .section-heading, .project, .experience-list > details, .writing-grid > .article, .footer h2').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Pritom Purkayasta, home">pritom<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#stack">Stack</a><a href="#experience">Experience</a><a href="#work">Projects</a><a href="#writing">Writing</a>
        </nav>
        <div className="header-social"><a href={contact.github} target="_blank" rel="noreferrer"><SocialIcon name="GitHub" />GitHub <Arrow /></a><a href={contact.linkedin} target="_blank" rel="noreferrer"><SocialIcon name="LinkedIn" />LinkedIn <Arrow /></a><a href={contact.email}><SocialIcon name="Email" />Email <Arrow /></a></div>
      </header>

      <main id="top">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Pritom<br />Purkayasta<span className="hero-dot">.</span></h1>
            <p className="hero-description">Software engineer building cloud-native systems, useful developer tools, and practical AI applications. Around {profile.years} years of turning complex problems into software that works.</p>
            <blockquote className="hero-ai-note"><p>I use Claude Code and Copilot every day, and <mark>I read every line they write.</mark> <strong>AI makes me faster. It doesn’t make me careless.</strong></p></blockquote>
            <p className="hero-location">Currently based in the United States</p>
            <a className="hero-button" href="#work">Explore my work <Arrow /></a>
          </div>
          <figure className="hero-portrait">
            <img src={`${import.meta.env.BASE_URL}profile-picture.webp`} width="429" height="584" alt="Pritom Purkayasta in profile, arms crossed" fetchPriority="high" />
          </figure>
        </section>



        <section className="work section-wrap" id="work">
          <div className="section-heading"><div><p className="section-label">A selection of things I’ve built</p><h2>Selected <em>work.</em></h2></div><a className="text-link" href={contact.github} target="_blank" rel="noreferrer">All projects on GitHub <Arrow /></a></div>
          <div className="project-list">{projects.map((project, i) => <div className="project" key={project.title}>
            <span className="project-number">0{i + 1}</span><div className="project-main"><h3><a href={project.link} target="_blank" rel="noreferrer">{project.title}</a></h3><p>{project.description}</p><div className="project-links"><a href={project.link} target="_blank" rel="noreferrer">{project.note === 'private repo' ? 'GitHub profile' : project.note === 'NuGet package' ? 'View on NuGet' : 'View source'} <Arrow /></a>{project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer">Open app <Arrow /></a>}</div></div><div className="project-meta"><span>{project.tech.join(' / ')}</span>{project.note && <small>{project.note}</small>}{project.nugetPackages && <div className="nuget-badges">{project.nugetPackages.map(packageId => <img key={packageId} src={`https://img.shields.io/nuget/dt/${packageId}?label=${encodeURIComponent(packageId)}&color=bd2737`} alt={`${packageId} total NuGet downloads`} loading="lazy" />)}</div>}</div><span className="project-arrow" aria-hidden="true"><Arrow /></span>
          </div>)}</div>
        </section>

        <section className="stack section-wrap" id="stack"><div className="section-heading"><h2>My <em>stack.</em></h2></div><div className="stack-list">{skills.map(group => <div className="stack-row" key={group.genre}><h3>{group.genre}</h3><div>{group.items.map(item => <span key={item}><StackIcon name={item} />{item}</span>)}</div></div>)}</div></section>

        <section className="experience section-wrap" id="experience">
          <div className="section-heading"><div><p className="section-label">The path so far</p><h2>Built through <em>experience.</em></h2></div><p className="heading-note">From first APIs to distributed systems, modern platforms, and the people behind them.</p></div>
          <div className="experience-list">{experience.map(company => <details key={company.company}><summary><span>{company.period}</span><strong>{company.company}</strong><span className="experience-role">{company.roles[company.roles.length - 1].title}</span><span className="plus" aria-hidden="true">+</span></summary><div className="roles">{[...company.roles].reverse().map(role => <div key={role.title}><h3>{role.title} <span>{role.period}</span></h3><ul>{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div>)}</div></details>)}</div>
          <details className="more-details" open><summary>Education, skills &amp; credentials <span aria-hidden="true">+</span></summary><div className="details-grid"><div><h3>Education</h3>{education.map(item => <p key={item.school}>{item.degree}<br />{item.school}<br />{item.period}</p>)}<h3>Languages</h3><p>{languages.join(' · ')}</p></div><div><h3>What I work with</h3>{skills.map(group => <p key={group.genre}><strong>{group.genre}</strong><br />{group.items.join(' · ')}</p>)}</div><div><h3>Certifications</h3>{certifications.map(item => <p key={item.title}><a href={item.link} target="_blank" rel="noreferrer">{item.title} <Arrow /></a></p>)}<h3>Publication</h3><p><a href={publication.link} target="_blank" rel="noreferrer">{publication.title} <Arrow /></a></p></div></div></details>
        </section>

        <section className="writing section-wrap" id="writing">
          <div className="section-heading"><div><p className="section-label">Notes from the journey</p><h2>Thinking <em>out loud.</em></h2></div><p className="heading-note">Writing helps me understand the things I’m curious about. Here are a few of those notes.</p></div>
          <div className="writing-grid">{writing.slice(0, 4).map(article => <a className="article" key={article.title} href={article.link} target="_blank" rel="noreferrer"><span>{article.topic}</span><h3>{article.title}</h3><p>{article.blurb}</p><span className="article-arrow"><Arrow /></span></a>)}</div>
          <details className="more-writing"><summary>More writing <span aria-hidden="true">+</span></summary><div className="writing-grid">{writing.slice(4).map(article => <a className="article" key={article.title} href={article.link} target="_blank" rel="noreferrer"><span>{article.topic}</span><h3>{article.title}</h3><p>{article.blurb}</p><span className="article-arrow"><Arrow /></span></a>)}</div></details>
        </section>
      </main>
      <footer id="contact" className="footer"><div className="section-wrap"><p className="section-label">Have something in mind?</p><h2>Let’s make<br /><em>something good.</em></h2><a className="footer-email" href={contact.email}>Get in touch <Arrow /></a><div className="footer-bottom"><span>© {new Date().getFullYear()} Pritom Purkayasta</span><div><a href={contact.github}><SocialIcon name="GitHub" />GitHub <Arrow /></a><a href={contact.linkedin}><SocialIcon name="LinkedIn" />LinkedIn <Arrow /></a><a href={contact.hashnode}><SocialIcon name="Hashnode" />Hashnode <Arrow /></a><a href={contact.medium}><SocialIcon name="Medium" />Medium <Arrow /></a></div><a href="#top">Back to top ↑</a></div></div></footer>
    </>
  )
}
export default App

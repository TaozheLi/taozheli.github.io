import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';
import { IconLinkedin } from '@components/icons';
import profile from '../profile.json';

const Main = styled.main`
  counter-reset: section;
  .hero { min-height: 85vh; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
  .featured-demo { padding-top: 0; }
  .demo-frame { margin: 0; border: 1px solid var(--lightest-navy); border-radius: var(--border-radius); overflow: hidden; background: var(--light-navy); }
  .demo-frame + .demo-frame { margin-top: 32px; }
  .demo-frame .demo-video-standard { aspect-ratio: 3 / 1; }
  .demo-frame video { display: block; width: 100%; height: auto; aspect-ratio: 28 / 9; background: #020c1b; }
  .demo-frame figcaption { padding: 18px 24px; color: var(--light-slate); font-size: var(--fz-md); }
  .demo-frame p { margin: 0; }
  .demo-frame figcaption h3 { margin: 0 0 10px; color: var(--lightest-slate); font-size: var(--fz-lg); }
  .eyebrow { color: var(--green); font-family: var(--font-mono); }
  .hero h1 { margin: 15px 0; }
  .hero h2 { font-size: clamp(28px, 5vw, 60px); color: var(--slate); }
  .hero p { max-width: 620px; }
  .button { ${({ theme }) => theme.mixins.bigButton}; margin-top: 24px; }
  section { max-width: 1000px; scroll-margin-top: 100px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px; }
  article { padding: 28px; background: var(--light-navy); border-radius: var(--border-radius); }
  article h3 { color: var(--lightest-slate); }
  .meta { font-family: var(--font-mono); font-size: var(--fz-sm); color: var(--green); }
  .links { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 20px; }
  .links a { color: var(--green); }
  .empty { padding: 28px; border: 1px dashed var(--lightest-navy); border-radius: var(--border-radius); }
  .contact { max-width: 1000px; text-align: left; }
  .contact > p { max-width: 650px; }
  .contact-actions { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 32px; }
  .contact-actions a { display: inline-flex; align-items: center; justify-content: center; gap: 12px; width: 300px; max-width: 100%; min-height: 64px; padding: 16px 18px; border: 1px solid var(--green); border-radius: var(--border-radius); background: var(--light-navy); color: var(--green); font-family: var(--font-mono); font-size: var(--fz-sm); line-height: 1.4; transition: var(--transition); }
  .contact-actions a::after { display: none; }
  .contact-actions a:hover, .contact-actions a:focus-visible { background: var(--lightest-navy); }
  .contact-actions a:focus-visible { outline: 2px solid var(--green); outline-offset: 5px; }
  .contact-actions svg { display: block; width: 22px; height: 22px; flex-shrink: 0; fill: none; stroke: currentColor; }
  .publication-header { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 24px; margin-bottom: 30px; }
  .publication-header .numbered-heading { margin-bottom: 0; }
  .scholar-link { display: inline-flex; align-items: center; gap: 8px; padding: 12px 18px; border: 1px solid var(--green); border-radius: var(--border-radius); color: var(--green); font-family: var(--font-mono); font-size: var(--fz-sm); }
  .scholar-link:hover, .scholar-link:focus-visible { background: var(--light-navy); }
  .scholar-link::after { display: none; }
  .draft { font-size: var(--fz-sm); color: var(--green); }
`;

const ExternalLink = ({ href, children }) =>
  href ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> : null;
ExternalLink.propTypes = { href: PropTypes.string, children: PropTypes.node };

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <Main className="fillHeight">
      <section className="hero">
        <span className="eyebrow">Hi, my name is</span>
        <h1 className="big-heading">{profile.name}.</h1>
        <h2>{profile.headline}</h2>
        <p>{profile.intro}</p>
        {profile.intro.startsWith('Personal website in preparation') && <p className="draft">Draft portfolio · Personal details pending</p>}
        <a className="button" href="#projects">Explore my work</a>
      </section>
      <section id="demo" className="featured-demo" aria-labelledby="demo-title">
        <h2 id="demo-title" className="numbered-heading">Demo Presentation</h2>
        <figure className="demo-frame">
          <video controls playsInline preload="none" poster="/videos/end2end-sr-2026-12-poster.jpg" aria-label="Our first end-to-end driving model trained on OU Norman campus data, using seven cameras, ego-vehicle state, and driving commands without LiDAR">
            <source src="/videos/end2end-sr-2026-12.mp4" type="video/mp4" />
            Your browser does not support embedded video. <a href="/videos/end2end-sr-2026-12.mp4">Open the demonstration video.</a>
          </video>
          <figcaption>
            <h3>Our First End-to-End Driving Model · OU Norman Campus</h3>
            <p>This demo showcases our first end-to-end autonomous driving model, trained on data collected by our team at the University of Oklahoma’s Norman campus. The model takes seven camera views, ego-vehicle state, and driving commands as inputs, without using LiDAR. The model is deployed on NVIDIA Thor. The visualization presents these camera views alongside perception and planning outputs, including surrounding objects, road layout, and the predicted driving path.</p>
          </figcaption>
        </figure>
        <figure className="demo-frame">
          <video className="demo-video-standard" controls playsInline preload="none" poster="/videos/occupancy-topview-2026-12-poster.jpg" aria-label="Multi-camera perception and bird’s-eye-view semantic occupancy prediction, 30-second demonstration">
            <source src="/videos/occupancy-topview-2026-12.mp4" type="video/mp4" />
            Your browser does not support embedded video. <a href="/videos/occupancy-topview-2026-12.mp4">Open the second demonstration video.</a>
          </video>
          <figcaption><p>Multi-camera perception and bird’s-eye-view semantic occupancy prediction · 30 seconds.</p></figcaption>
        </figure>
      </section>
      <section id="about">
        <h2 className="numbered-heading">About Me</h2>
        <p>My work connects visual understanding with practical autonomous systems—from dynamic SLAM to multi-camera occupancy prediction and efficient deployment.</p>
        {profile.skills.length > 0 && <p className="meta">{profile.skills.join(' · ')}</p>}
      </section>
      <section id="education">
        <h2 className="numbered-heading">Education</h2>
        <div className="grid">{profile.education.map((item, i) => (
          <article key={i}><h3>{item.institution}</h3><p>{item.degree}</p><p className="meta">{item.dates}</p><p>{item.location}</p></article>
        ))}</div>
      </section>
      <section id="jobs">
        <h2 className="numbered-heading">Experience</h2>
        {profile.experience.length ? <div className="grid">{profile.experience.map((item, i) => (
          <article key={i}><h3>{item.role} · {item.organization}</h3><p className="meta">{item.dates}</p><p>{item.description}</p></article>
        ))}</div> : <p className="empty">Education and experience will be added here.</p>}
      </section>
      <section id="projects">
        <h2 className="numbered-heading">Selected Projects</h2>
        {profile.projects.length ? <div className="grid">{profile.projects.map((item, i) => (
          <article key={i}>
            <p className="meta">{item.dates}</p><h3>{item.title}</h3><p>{item.description}</p><p>{item.contribution}</p>
            <p className="meta">{(item.tech || []).join(' · ')}</p>
            <div className="links"><ExternalLink href={item.code}>GitHub ↗</ExternalLink><ExternalLink href={item.demo}>Demo ↗</ExternalLink></div>
          </article>
        ))}</div> : <p className="empty">Project summaries, contributions, results, and code links will appear here.</p>}
      </section>
      <section id="publications">
        <div className="publication-header">
          <h2 className="numbered-heading">Publications</h2>
          <a className="scholar-link" href="https://scholar.google.com/citations?user=lVmYQAUAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Google Scholar <span aria-hidden="true">↗</span></a>
        </div>
        {profile.publications.length ? <div className="grid">{profile.publications.map((item, i) => (
          <article key={i}>
            <p className="meta">{item.venue} · {item.year}</p><h3>{item.title}</h3><p>{item.authors}</p><p>{item.summary}</p>
            <div className="links"><ExternalLink href={item.pdf}>Paper ↗</ExternalLink><ExternalLink href={item.code}>Code ↗</ExternalLink><ExternalLink href={item.project}>Project ↗</ExternalLink></div>
          </article>
        ))}</div> : <p className="empty">Paper titles, authors, venues, PDFs, and code will appear here.</p>}
      </section>
      <section id="awards">
        <h2 className="numbered-heading">Awards</h2>
        <ul>{profile.awards.map(award => <li key={award}>{award}</li>)}</ul>
      </section>
      <section id="contact" className="contact">
        <h2 className="numbered-heading">Get In Touch</h2>
        <p>I’m interested in internship opportunities and full-time opportunities in visual perception, autonomous driving, machine learning, and software development. For opportunities and collaboration, please reach out.</p>
        <div className="contact-actions" aria-label="Contact and professional profile">
          <a href={`mailto:${profile.email}`}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg><span>{profile.email}</span></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span aria-hidden="true"><IconLinkedin /></span><span>LinkedIn</span></a>
        </div>
      </section>
    </Main>
  </Layout>
);
IndexPage.propTypes = { location: PropTypes.object.isRequired };
export default IndexPage;

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';
import { IconLinkedin } from '@components/icons';
import profile from '../profile.json';

const Main = styled.main`
  counter-reset: section;
  .hero { min-height: 85vh; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
  .featured-demo { padding-top: 0; }
  .lab-car-section { padding-top: 0; }
  .experimental-setup { margin-bottom: 0; padding: 24px; background: var(--light-navy); border: 1px solid var(--lightest-navy); border-radius: var(--border-radius); }
  .experimental-setup h3 { color: var(--lightest-slate); margin-top: 0; }
  .setup-photo { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: contain; background: #020c1b; border-radius: var(--border-radius); }
  .setup-thumbnails { display: flex; gap: 10px; margin: 12px 0 24px; }
  .setup-thumbnails button { flex: 1; min-width: 0; padding: 3px; border: 2px solid transparent; border-radius: var(--border-radius); background: transparent; cursor: pointer; }
  .setup-thumbnails button[aria-pressed='true'] { border-color: var(--green); }
  .setup-thumbnails button:focus-visible { outline: 2px solid var(--green); outline-offset: 3px; }
  .setup-thumbnails img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
  .experimental-setup li { margin-bottom: 8px; }
  .experimental-setup p:last-child { margin-bottom: 0; }
  @media (max-width: 480px) { .experimental-setup { padding: 16px; } .setup-thumbnails { gap: 4px; } }

  .demo-frame { margin: 0; border: 1px solid var(--lightest-navy); border-radius: var(--border-radius); overflow: hidden; background: var(--light-navy); }
  .demo-frame + .demo-frame { margin-top: 32px; }
  .demo-frame .demo-video-maplabel { aspect-ratio: 16 / 9; }
  .demo-features { padding-left: 22px; margin: 16px 0; }
  .demo-features li { margin-bottom: 10px; }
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

const setupPhotos = [
  { file: 'vehicle-3.jpg', alt: 'MiLa autonomous driving research vehicle, front three-quarter view' },
  { file: 'vehicle-4.jpg', alt: 'Side view of the MiLa vehicle and roof-mounted sensor rig' },
  { file: 'vehicle-2.jpg', alt: 'MiLa Autonomous Driving branding and roof sensors' },
  { file: 'vehicle-5.jpg', alt: 'Front view of the research vehicle and sensor arrangement' },
  { file: 'vehicle-1.jpg', alt: 'Rear view showing the roof-mounted sensor rig and cabling' },
];

const LabCarSetup = () => {
  const [selected, setSelected] = useState(0);
  return (
    <div className="experimental-setup" id="experimental-setup">
      <img className="setup-photo" src={`/images/experimental-setup/${setupPhotos[selected].file}`} alt={setupPhotos[selected].alt} width="1024" height="768" />
      <div className="setup-thumbnails" role="group" aria-label="Research vehicle photos">
        {setupPhotos.map((photo, index) => (
          <button key={photo.file} type="button" aria-label={`Show photo ${index + 1}: ${photo.alt}`} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <img src={`/images/experimental-setup/${photo.file}`} alt="" loading="lazy" width="160" height="120" />
          </button>
        ))}
      </div>
      <p>MiLa’s autonomous driving research platform at the University of Oklahoma.</p>
      <ul>
        <li><strong>7 cameras:</strong> two front-facing (front_wide, front_narrow), one rear-facing (back_wide), and four corner views (front_left, front_right, back_left, back_right).</li>
        <li><strong>Ouster OS1-128:</strong> 128-beam LiDAR</li>
        <li><strong>NVIDIA Thor:</strong> in-vehicle computing chip.</li>
      </ul>
      <p>The end-to-end model uses only the seven cameras, ego-vehicle state, and driving commands; LiDAR is not used as a model input.</p>
    </div>
  );
};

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
      <section id="lab-car-setup" className="lab-car-section" aria-labelledby="lab-car-title">
        <h2 id="lab-car-title" className="numbered-heading">Lab Car Setup</h2>
        <LabCarSetup />
      </section>
      <section id="demo" className="featured-demo" aria-labelledby="demo-title">
        <h2 id="demo-title" className="numbered-heading">Project Presentation</h2>
        <figure className="demo-frame">
          <video className="demo-video-maplabel" controls playsInline preload="none" poster="/videos/maplabel-demo-poster.jpg" aria-label="MapLabel: HD-map labeling for autonomous driving">
            <source src="/videos/maplabel-demo.mp4" type="video/mp4" />
            Your browser does not support embedded video. <a href="/videos/maplabel-demo.mp4">Open the MapLabel demonstration video.</a>
          </video>
          <figcaption>
            <h3>MapLabel: HD-map labeling for autonomous driving</h3>
            <ul className="demo-features">
              <li><strong>Auto-built maps:</strong> each drive’s LiDAR scans are merged into a clean top-down map, with vehicles and pedestrians removed.</li>
              <li><strong>AI pre-labels:</strong> a model proposes lane lines, road boundaries, crosswalks and stop lines; labelers accept (Y), reject (X) or draw the rest.</li>
              <li><strong>Camera check:</strong> labels are projected live into all 7 cameras to verify frame by frame.</li>
              <li><strong>Quality control:</strong> automatic checks on submit, plus a review dashboard.</li>
            </ul>
            <p><strong>Result:</strong> 21 drives, 26.4 km, 2,961 map elements, labeled by 8 people in the browser and used to train SparseDrive, a camera-only end-to-end driving model.</p>
          </figcaption>
        </figure>
        <figure className="demo-frame">
          <video controls playsInline preload="none" poster="/videos/end2end-sr-2026-12-poster-79s.jpg" aria-label="SparseDrive-MiLa camera-only end-to-end driving model, using seven cameras at 10 Hz on OU campus drives">
            <source src="/videos/end2end-sr-trimmed-2026-12.mp4" type="video/mp4" />
            Your browser does not support embedded video. <a href="/videos/end2end-sr-trimmed-2026-12.mp4">Open the demonstration video.</a>
          </video>
          <figcaption>
            <h3>SparseDrive-MiLa: camera-only end-to-end driving model</h3>
            <ul className="demo-features">
              <li><strong>Built an autonomous driving system from scratch:</strong> developed the complete pipeline from sensor integration and data collection to model training and real-vehicle deployment.</li>
              <li><strong>Camera-only:</strong> 7 cameras at 10 Hz. LiDAR is used only for training labels and depth supervision, not on the car.</li>
              <li><strong>One network, every task:</strong>
                <ul>
                  <li>3D detection and tracking (10 classes)</li>
                  <li>online mapping (lane dividers, road boundaries, crosswalks)</li>
                  <li>motion prediction for surrounding agents</li>
                  <li>3-second ego trajectory planning</li>
                </ul>
              </li>
              <li><strong>Developed and trained on our own data:</strong> a 7-camera end-to-end driving system trained on 21 campus drives (26.4 km, ~55k frames), with labels from MapLabel and LiDAR auto-labeling.</li>
              <li><strong>Results (held-out drives):</strong>
                <ul>
                  <li>detection mAP 0.375, map mAP 0.368</li>
                  <li>planning error (L2): 0.19 m at 1 s, 0.50 m at 2 s, 0.93 m at 3 s</li>
                </ul>
              </li>
              <li><strong>Real-vehicle deployment:</strong> deployed on NVIDIA Jetson Thor, up to 15 fps; locked at 10 fps to match the 10 Hz training rate.</li>
            </ul>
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

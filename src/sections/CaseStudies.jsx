import { useState, useCallback, useEffect, useRef, Fragment } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import WorkDeck from '../components/WorkDeck';
import useReducedMotion from '../hooks/useReducedMotion';

const ease = [0.22, 1, 0.36, 1];

const projects = [
  {
    "id": "itu-space-services",
    "client": "International Telecommunication Union (ITU)",
    "title": "BR Space Services",
    "summary": "One hub for satellite filings, from operator draft to ITU publication.",
    "imageSize": [
      2880,
      1800
    ],
    "color": "#111111",
    "image": "/assets/projects/itu-space-services/cover.jpg",
    "video": "/assets/projects/itu-space-services/demo.mp4",
    "videoPoster": "/assets/projects/itu-space-services/poster.png",
    "videoCaption": "Aiko, a national administration reviewer, takes a package from her queue to the AI assistant.",
    "tags": [
      "AI assistant",
      "Regulatory workflow"
    ],
    "lead": "BR Space Services is a redesign prototype for the ITU Radiocommunication Bureau that brings the satellite filing journey into one hub, shaped around each role. Today that work is spread across more than ten separate applications, each with its own login and vocabulary, and status is chased by email.",
    "meta": {
      "capabilities": [
        "Service and workflow design",
        "Role-based workspaces",
        "AI assistant and daily briefs"
      ],
      "role": "Product and UX design, prototyping",
      "timeline": "2026",
      "platform": "Web application"
    },
    "sections": [
      {
        "heading": "The challenge",
        "body": "Every satellite network starts as a filing that moves from an operator, through a national administration, to the Bureau for checks, examination and publication. Along the way it passes through tools like SpaceCap, e-Submission, SpaceCom and BR IFIC, each with its own sign-in. Users get blocked without a reason, approvals happen outside the system and status depends on email."
      },
      {
        "heading": "What we built",
        "body": "A working prototype with a workspace for each role: operator, national administration, Bureau case worker and radio engineer. Each home puts deadlines, queues and alerts first, and shared pages cover messages, the calendar, coverage maps and the approval flow. The guided tour follows Aiko, a national administration reviewer, from her approval queue to accepting a package."
      },
      {
        "heading": "How AI helps",
        "body": "AI writes a daily brief from each person's sources, summarises packages and flags what has waited too long. An assistant knows which page you are on, suggests questions and answers with linked sources. Every AI output is labelled and sourced, and AI explains but never decides a regulatory outcome."
      }
    ],
    "problems": [
      "Filing work is split across more than ten tools with separate logins",
      "Status is chased by email, and blocked users get no reason",
      "National approval happens outside the system before the Bureau receives a filing"
    ],
    "images": [
      {
        "src": "/assets/projects/itu-space-services/screen-1.png",
        "caption": "Aiko's home: deadlines, approval queue and the AI daily brief",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/itu-space-services/screen-2.png",
        "caption": "Approval queue with pre-check results and an AI queue insight",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/itu-space-services/screen-3.png",
        "caption": "Package review: beam coverage map and the countries it reaches",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/itu-space-services/screen-4.png",
        "caption": "The assistant answers what in BR IFIC 3082 affects her networks",
        "device": "desktop"
      }
    ]
  },
  {
    "id": "carlsberg-onemaintenance",
    "client": "Carlsberg Group",
    "title": "OneMaintenance",
    "summary": "Asset and maintenance planning that connects every brewery's equipment, work and spare parts.",
    "imageSize": [
      1440,
      900
    ],
    "color": "#1a1a1a",
    "image": "/assets/projects/carlsberg-onemaintenance/cover.jpg",
    "video": "/assets/projects/carlsberg-onemaintenance/demo.mp4",
    "videoPoster": "/assets/projects/carlsberg-onemaintenance/poster.png",
    "videoCaption": "Mikkel, a maintenance planner, finds a service kit for an overdue beer separator at another brewery.",
    "tags": [
      "Asset management",
      "AI assistant"
    ],
    "lead": "OneMaintenance is a maintenance demo for brewery planners that puts assets, work orders and spare parts across the brewery network in one place. A planner can go from an overdue service to a spare part sitting in another brewery's storeroom without switching systems.",
    "meta": {
      "capabilities": [
        "Product design",
        "3D network explorer",
        "AI recommendations"
      ],
      "role": "Product and UX design, prototyping",
      "timeline": "2026",
      "platform": "Web application"
    },
    "sections": [
      {
        "heading": "The challenge",
        "body": "A maintenance planner pieces together one job from SAP, spreadsheets, manuals and condition reports. Stock at other breweries isn't visible, so when a part is missing locally the default is to buy new and wait weeks."
      },
      {
        "heading": "What we built",
        "body": "A dashboard that starts the planner's week with what is urgent, and a Network Explorer that puts every brewery on one map. Selecting an asset flies into the site in 3D and shows its condition, upcoming work, stock and production plan in one panel."
      },
      {
        "heading": "How AI helps",
        "body": "The planner can ask the network a question, such as whether a service kit is in stock, and get an answer with the breweries that can supply it, ranked by distance and delivery time. Opportunities across execution, strategy and spare parts explain their reasoning, and nothing changes without the planner's approval."
      }
    ],
    "problems": [
      "One maintenance job spread across four systems",
      "Spare parts at other breweries invisible to the planner",
      "Shortages found late, when buying new is the only option"
    ],
    "images": [
      {
        "src": "/assets/projects/carlsberg-onemaintenance/screen-1.png",
        "caption": "The planner's dashboard, with overdue work and value opportunities up front",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/carlsberg-onemaintenance/screen-2.png",
        "caption": "The beer separator in 3D, with its condition and upcoming work beside it",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/carlsberg-onemaintenance/screen-3.png",
        "caption": "Asking the network for a service kit shows which breweries can send one",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/carlsberg-onemaintenance/screen-4.png",
        "caption": "Opportunities across execution, strategy and spare parts",
        "device": "desktop"
      }
    ]
  },
  {
    "id": "the-kickoff",
    "client": "Personal project",
    "title": "Kickoff Hub",
    "summary": "A mobile-first scores app with matchday stories, match analysis, standings and trivia.",
    "imageSize": [
      2880,
      1800
    ],
    "color": "#0d0d0d",
    "image": "/assets/projects/the-kickoff/cover.jpg",
    "video": "/assets/projects/the-kickoff/demo.mp4",
    "videoPoster": "/assets/projects/the-kickoff/poster.png",
    "videoCaption": "Matchday story, match analysis, standings, Ask Kickoff and trivia",
    "videoDevice": "phone",
    "tags": [
      "Sports",
      "Mobile web"
    ],
    "lead": "Kickoff Hub is a live scores app I designed and built for football and other sports, live at thekickoffhub.com. It turns raw scores into things a fan can read at a glance: a matchday story per league, a short preview for every match and a trivia round per competition.",
    "meta": {
      "capabilities": [
        "Product design",
        "Front-end build",
        "Data and match modelling"
      ],
      "role": "Designer and developer",
      "timeline": "2026",
      "platform": "Mobile web app"
    },
    "sections": [
      {
        "heading": "The challenge",
        "body": "Score apps tend to be long lists of numbers, the same for every league. Fans want to know what matters today, who is favoured and how the table moves, without reading paragraphs."
      },
      {
        "heading": "What we built",
        "body": "One codebase covers football, American football, basketball, ice hockey, baseball, motorsport and tennis, with each league configured in a single file. Every league gets a matchday story with a 3D scene, match pages lead with a short analysis card, and standings show qualification and relegation zones with short, full and form views."
      },
      {
        "heading": "How AI helps",
        "body": "Ask Kickoff takes a plain question, such as how Arsenal are doing, and answers only from the app's own scores and stats. Match analysis is built in code from a facts packet and a Dixon-Coles model backtested on the last full season, never handed to a language model, so every number can be traced."
      }
    ],
    "problems": [
      "Score lists that look the same for every league",
      "Predictions that lean on betting markets",
      "Match context buried in long articles"
    ],
    "images": [
      {
        "src": "/assets/projects/the-kickoff/screen-1.png",
        "caption": "Premier League matchday story with its 3D scene",
        "device": "phone"
      },
      {
        "src": "/assets/projects/the-kickoff/screen-2.png",
        "caption": "Match preview with model odds and recent form",
        "device": "phone"
      },
      {
        "src": "/assets/projects/the-kickoff/screen-3.png",
        "caption": "Standings with qualification and relegation zones",
        "device": "phone"
      },
      {
        "src": "/assets/projects/the-kickoff/screen-4.png",
        "caption": "Timed trivia round for the Premier League",
        "device": "phone"
      }
    ]
  },
  {
    "id": "difc-wills",
    "client": "DIFC Courts",
    "title": "CourtX Wills",
    "summary": "An AI guide that walks people through registering a will inside a 3D court building.",
    "imageSize": [
      1440,
      900
    ],
    "color": "#181818",
    "image": "/assets/projects/difc-wills/cover.jpg",
    "video": "/assets/projects/difc-wills/demo.mp4",
    "videoPoster": "/assets/projects/difc-wills/poster.png",
    "videoCaption": "Registering a will with CourtX, from first question to submitted receipt",
    "tags": [
      "Conversational AI",
      "3D prototype"
    ],
    "lead": "CourtX replaces the DIFC Courts wills forms with one guided conversation, set inside a live 3D court building where each section of the will has its own room. It is the test case for moving the whole e-registry from forms to an AI-led journey.",
    "meta": {
      "capabilities": [
        "Conversational UX",
        "3D and motion prototyping",
        "AI journey design"
      ],
      "role": "Product design and prototyping",
      "timeline": "2026",
      "platform": "Web application"
    },
    "sections": [
      {
        "heading": "The challenge",
        "body": "Today's wills service at DIFC Courts is a form-led portal. The court wanted a blue-sky, AI-first version for individuals, lawyers and couples that still hands off to its existing registry review."
      },
      {
        "heading": "What we built",
        "body": "A clickable prototype where a guide asks one question at a time while the will writes itself on glass pages beside the chat. A Three.js court hall sits behind the journey, and the camera walks through double doors from the library to the treasury, rotunda, gallery, reading room and registry as the will takes shape."
      },
      {
        "heading": "How AI helps",
        "body": "CourtX reads a passport and Emirates ID, pulls assets from existing documents and flags gaps, like a second bank account or a witness who also inherits. People can ask a question at any point and the will stays exactly as it was."
      }
    ],
    "problems": [
      "Forms that ask for a will type before understanding the person",
      "Identity and asset details typed in by hand",
      "Conflicts, like a witness who also inherits, caught late"
    ],
    "images": [
      {
        "src": "/assets/projects/difc-wills/screen-1.png",
        "caption": "The welcome, with the guide in the 3D court hall",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/difc-wills/screen-2.png",
        "caption": "Identity details read from sample passport and Emirates ID",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/difc-wills/screen-3.png",
        "caption": "Gifts assigned per asset on liquid glass",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/difc-wills/screen-4.png",
        "caption": "The estate map of people, roles and assets",
        "device": "desktop"
      }
    ]
  },
  {
    "id": "terminal42",
    "client": "Design experiment",
    "title": "Terminal 42",
    "summary": "An AI-first desktop workspace that puts the terminal, design and memory in one place.",
    "imageSize": [
      1440,
      900
    ],
    "color": "#141414",
    "image": "/assets/projects/terminal42/cover.jpg",
    "video": "/assets/projects/terminal42/demo.mp4",
    "videoPoster": "/assets/projects/terminal42/poster.png",
    "videoCaption": "A one-minute walkthrough of the workspace, brain, activity and design studio.",
    "tags": [
      "AI tooling",
      "Desktop app"
    ],
    "lead": "Terminal 42 is my own Electron workspace that wraps the GitHub Copilot CLI with a design studio, a persistent brain and an activity log. It tests what a tool looks like when AI is the starting point, not a panel added to an existing editor.",
    "meta": {
      "capabilities": [
        "Product concept",
        "Interaction design",
        "Electron and React build"
      ],
      "role": "Concept, design and build",
      "timeline": "2026",
      "platform": "Desktop application (macOS and Windows)"
    },
    "sections": [
      {
        "heading": "The experiment",
        "body": "Most AI in developer tools is bolted onto an IDE as an afterthought. I kept switching between code and design tools, and re-explaining my stack at the start of every session. I wanted to see what one workspace built around the AI would feel like."
      },
      {
        "heading": "What I built",
        "body": "An Electron app with a full xterm.js terminal running the Copilot CLI, a design studio that goes from a short brief to a live, editable preview with export to Figma, and a brain for preferences and project rules. An activity dashboard tracks sessions, designs, tasks and token usage."
      },
      {
        "heading": "How AI helps",
        "body": "The copilot takes plain language in the terminal and in design chats. Brain rules are applied to every run, so the AI already knows how I work. In the design studio I can preview the exact prompt before it generates, then tweak one piece while the rest stays as it was."
      }
    ],
    "problems": [
      "AI added to IDEs as an afterthought",
      "Constant switching between code and design tools",
      "Re-explaining the stack every session"
    ],
    "images": [
      {
        "src": "/assets/projects/terminal42/screen-1.png",
        "caption": "Design gallery with every generated design in one place",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/terminal42/screen-2.png",
        "caption": "Live preview next to the chat, with edit, export and Figma",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/terminal42/screen-3.png",
        "caption": "Brain holds working rules and design rules as text and a mind map",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/terminal42/screen-4.png",
        "caption": "Automations for recurring design and research tasks",
        "device": "desktop"
      }
    ]
  },
  {
    "id": "voice-orb",
    "client": "Independent project",
    "title": "Voice Orb",
    "summary": "A studio for designing how a voice AI assistant looks while it listens and talks.",
    "imageSize": [
      1440,
      900
    ],
    "color": "#141414",
    "image": "/assets/projects/voice-orb/cover.jpg",
    "video": "/assets/projects/voice-orb/demo.mp4",
    "videoPoster": "/assets/projects/voice-orb/poster.png",
    "videoCaption": "Template, states, a simulated conversation, color, chat preview and export",
    "tags": [
      "Voice AI",
      "WebGL"
    ],
    "lead": "Voice Orb is a web studio for designing expressive, voice-reactive orbs for AI assistants, with a live WebGL preview. It lets me shape how an assistant looks when it listens, thinks and replies, then export that design straight into a product.",
    "meta": {
      "capabilities": [
        "Interaction and motion design",
        "WebGL and shader build",
        "Export to web and native apps"
      ],
      "role": "Concept, design and build",
      "timeline": "2026",
      "platform": "Web application"
    },
    "sections": [
      {
        "heading": "The idea",
        "body": "A voice assistant has no screen layout to lean on, so its visual presence has to show whose turn it is. I wanted one place to design that presence, judge it in motion and in real product chrome, and hand it to a build without redrawing it."
      },
      {
        "heading": "What I built",
        "body": "A real-time WebGL preview with more than 30 starting presets, editable palettes, materials, particles and motion, and separate idle, listening, thinking and responding states. Conversation simulations play back and forth, interruptions, long answers and silence without a microphone, and the orb can be previewed in a phone, tablet, desktop or beside a chat transcript. Designs save as templates and export to React, iOS, Android or a single offline HTML file."
      },
      {
        "heading": "How AI helps",
        "body": "Every export carries a voice agent bridge that listens to the user's microphone and the agent's speech and moves the orb between states on its own. Each bundle also includes a wiring guide and a self-contained prompt that an AI coding tool can follow to connect the orb to a live voice agent."
      }
    ],
    "problems": [
      "Voice assistants that give no visual sign of whose turn it is",
      "Motion that can only be judged with a live microphone",
      "Design files that have to be rebuilt by hand for web, iOS and Android"
    ],
    "images": [
      {
        "src": "/assets/projects/voice-orb/screen-1.png",
        "caption": "Ink preset responding, with the settings panel hidden",
        "device": "browser"
      },
      {
        "src": "/assets/projects/voice-orb/screen-2.png",
        "caption": "Material controls beside the live preview",
        "device": "browser"
      },
      {
        "src": "/assets/projects/voice-orb/screen-3.png",
        "caption": "A simulated conversation beside a chat transcript",
        "device": "browser"
      },
      {
        "src": "/assets/projects/voice-orb/screen-4.png",
        "caption": "Phone preview and iOS export",
        "device": "browser"
      }
    ]
  },
  {
    "id": "procura",
    "client": "Concept project",
    "title": "Procura",
    "summary": "An agentic procurement platform where agents run the buying and people handle exceptions.",
    "imageSize": [
      1440,
      900
    ],
    "color": "#141414",
    "image": "/assets/projects/procura/cover.jpg",
    "video": "/assets/projects/procura/demo.mp4",
    "videoPoster": "/assets/projects/procura/poster.png",
    "videoCaption": "Walkthrough: from the command center to a handoff, a live agent-to-agent negotiation and the trust journey.",
    "tags": [
      "Agent experience",
      "Procurement"
    ],
    "lead": "Procura is an interactive demo of a procurement platform for healthcare supply companies, where specialised agents handle sourcing, negotiation and contracting in the background. It explores what agent experience looks like in practice: a person stays in the loop only at the decisions that need judgment.",
    "meta": {
      "capabilities": [
        "Agent experience design",
        "Interaction design",
        "Interactive prototyping"
      ],
      "role": "Product and UX design, prototype build",
      "timeline": "2026",
      "platform": "Web application"
    },
    "sections": [
      {
        "heading": "The challenge",
        "body": "When agents negotiate with suppliers on your behalf, most of the work becomes invisible. A procurement lead still needs to know what is running, where an agent is stuck, and how far each agent is allowed to go without asking."
      },
      {
        "heading": "What we built",
        "body": "A command center that shows every agent at work and surfaces only what needs you. Handoffs that come with the agent's pick, the guardrail it hit and the alternatives. Negotiation threads where our sourcing agent talks to the supplier's sales agent in the open, and a guardrails editor written in plain language."
      },
      {
        "heading": "How AI helps",
        "body": "Agents source, counter and close deals within a spend cap and price latitude, and escalate anything above it. Each agent earns autonomy on a trust journey from supervised to trusted, based on deals closed inside policy, and policy stops still apply at every stage."
      }
    ],
    "problems": [
      "Agent work is hard to see and hard to trust",
      "People get pulled into every decision, not just the ones that matter",
      "Autonomy needs clear limits that can grow over time"
    ],
    "images": [
      {
        "src": "/assets/projects/procura/screen-1.png",
        "caption": "Command center with live orchestration of every agent and what needs you",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/procura/screen-2.png",
        "caption": "A handoff above the agent's authority, approved with full context",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/procura/screen-3.png",
        "caption": "Our sourcing agent negotiating with the supplier's sales agent",
        "device": "desktop"
      },
      {
        "src": "/assets/projects/procura/screen-4.png",
        "caption": "Trust journey: an agent earns autonomy by closing deals inside policy",
        "device": "desktop"
      }
    ]
  }
];

function DeviceImage({ src, caption, device = 'browser', alt, video, poster }) {
  const img = video
    ? <video src={video} poster={poster} controls playsInline preload="metadata" />
    : <img src={src} alt={alt} loading="lazy" />;
  let frame;
  if (device === 'laptop') {
    frame = (
      <div className="device device--laptop">
        <div className="device__screen">{img}</div>
        <div className="device__base"><span className="device__notch" /></div>
      </div>
    );
  } else if (device === 'phone') {
    frame = (
      <div className="device device--phone">
        <span className="device__camera" />
        <div className="device__screen">{img}</div>
      </div>
    );
  } else if (device === 'tablet') {
    frame = (
      <div className="device device--tablet">
        <span className="device__camera" />
        <div className="device__screen">{img}</div>
      </div>
    );
  } else if (device === 'desktop') {
    frame = (
      <div className="device device--desktop">
        <div className="device__screen">{img}</div>
        <div className="device__stand"><span className="device__neck" /><span className="device__foot" /></div>
      </div>
    );
  } else if (device === 'plain') {
    frame = <div className="device device--plain"><div className="device__screen">{img}</div></div>;
  } else {
    frame = (
      <div className="device device--browser">
        <div className="device__bar">
          <span className="device__dot" /><span className="device__dot" /><span className="device__dot" />
          <span className="device__url" />
        </div>
        <div className="device__screen">{img}</div>
      </div>
    );
  }
  return (
    <figure className="case-figure">
      {frame}
      {caption && <figcaption className="case-figure__caption">{caption}</figcaption>}
    </figure>
  );
}

function mixHex(hex, target, amt) {
  const h = (hex || '#141414').replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const tr = parseInt(target.slice(1, 3), 16);
  const tg = parseInt(target.slice(3, 5), 16);
  const tb = parseInt(target.slice(5, 7), 16);
  const mix = (a, t) => Math.round(a + (t - a) * amt);
  const to2 = (v) => v.toString(16).padStart(2, '0');
  return `#${to2(mix(r, tr))}${to2(mix(g, tg))}${to2(mix(b, tb))}`;
}

function surfacesFor(color) {
  const h = (color || '#141414').replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const towards = lum < 0.5 ? '#ffffff' : '#000000';
  return {
    panel: mixHex(color, towards, lum < 0.5 ? 0.08 : 0.07),
    panelStrong: mixHex(color, towards, lum < 0.5 ? 0.14 : 0.12),
  };
}

function ImageSlider({ images, title, projectTitle }) {
  const trackRef = useRef(null);
  const scrollByDir = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector('.case-slide');
    const amount = slide ? slide.getBoundingClientRect().width + 24 : track.clientWidth;
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };
  return (
    <section className="case-block case-slider">
      <div className="case-slider__head">
        <h3 className="case-block__label">{title}</h3>
        <div className="case-slider__nav">
          <button type="button" className="fan-arrow" aria-label="Previous image" onClick={() => scrollByDir(-1)}>&#8592;</button>
          <button type="button" className="fan-arrow" aria-label="Next image" onClick={() => scrollByDir(1)}>&#8594;</button>
        </div>
      </div>
      <div className="case-slider__track" ref={trackRef}>
        {images.map((img, i) => (
          <div className="case-slide" key={i}>
            <DeviceImage
              src={img.src || img}
              caption={img.caption}
              device={img.device || 'browser'}
              alt={`${projectTitle} - ${img.caption || 'product screenshot'}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function ExpandedCard({ project, cardRect, onClose, opener }) {
  const dialogRef = useRef(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.querySelector('button').focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], video[controls], [tabindex="0"]')]
        .filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [onClose, opener]);

  // Animate from card position to fullscreen
  const startX = cardRect ? cardRect.x + cardRect.width / 2 - window.innerWidth / 2 : 0;
  const startY = cardRect ? cardRect.y + cardRect.height / 2 - window.innerHeight / 2 : 0;
  const startScaleX = cardRect ? cardRect.width / window.innerWidth : 0.3;
  const startScaleY = cardRect ? cardRect.height / window.innerHeight : 0.4;

  const images = project.images || [];
  const heroImage = images[0];
  const galleryImages = images.slice(1);
  const meta = project.meta || {};
  const surfaces = surfacesFor(project.color);
  const metaItems = [
    ['Client', project.client],
    ['Capabilities', meta.capabilities],
    ['Role', meta.role],
    ['Platform', meta.platform],
    ['Timeline', meta.timeline],
  ].filter(([, v]) => v && (!Array.isArray(v) || v.length));

  return (
    <Motion.div
      ref={dialogRef}
      className="case-expanded"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`case-title-${project.id}`}
      style={{ background: project.color, '--panel': surfaces.panel, '--panel-strong': surfaces.panelStrong }}
      initial={reducedMotion ? false : { x: startX, y: startY, scaleX: startScaleX, scaleY: startScaleY }}
      animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { x: startX, y: startY, scaleX: startScaleX, scaleY: startScaleY, opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.28, ease }}
      onClick={onClose}
    >
      <Motion.div
        className="case-detail"
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.2, delay: reducedMotion ? 0 : 0.04, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="case-detail__back" onClick={onClose}>
          <svg className="work-arrow-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 12H4m7-7-7 7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to work
        </button>
        <header className="case-detail__hero">
          <h2 id={`case-title-${project.id}`} className="case-detail__title">{project.title}</h2>
          {project.lead && <p className="case-detail__lead">{project.lead}</p>}
          {metaItems.length > 0 && (
            <dl className="case-detail__meta">
              {metaItems.map(([label, value]) => (
                <div className="case-detail__meta-item" key={label}>
                  <dt>{label}</dt>
                  <dd>{Array.isArray(value) ? value.join(', ') : value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        {heroImage && !project.video && (
          <DeviceImage
            src={heroImage.src || heroImage}
            caption={heroImage.caption}
            device={heroImage.device || 'browser'}
            alt={`${project.title} - ${heroImage.caption || 'product screenshot'}`}
          />
        )}

        {project.video && (
          <section className="case-block case-demo">
            <h3 className="case-block__label">Live demo</h3>
            <DeviceImage
              video={project.video}
              poster={project.videoPoster}
              caption={project.videoCaption}
              device={project.videoDevice || 'laptop'}
              alt={`${project.title} demo video`}
            />
          </section>
        )}

        {project.sections && (
          <div className="case-detail__sections">
            {project.sections.map((s, i) => (
              <section className="case-section" key={i}>
                <h3 className="case-section__label">{s.heading}</h3>
                <p className="case-section__body">{s.body}</p>
              </section>
            ))}
          </div>
        )}

        {project.problems && project.problems.length > 0 && (
          <section className="case-block case-problems">
            <h3 className="case-block__label">The problems</h3>
            <ul className="case-problems__list">
              {project.problems.map((p, i) => (
                <li className="case-problems__item" key={i}>
                  <span className="case-problems__mark" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="case-problems__text">{p}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.process && project.process.length > 0 && (
          <section className="case-block case-journey-block">
            <h3 className="case-block__label">The UX journey</h3>
            <ol className="case-journey">
              {project.process.map((step, i) => (
                <Fragment key={i}>
                  <li className="case-journey__step">
                    <span className="case-journey__num">{String(i + 1).padStart(2, '0')}</span>
                    <h4 className="case-journey__title">{step.title}</h4>
                  </li>
                  {i < project.process.length - 1 && (
                    <li className="case-journey__arrow" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </li>
                  )}
                </Fragment>
              ))}
            </ol>
          </section>
        )}

        {project.outcomes && project.outcomes.length > 0 && (
          <section className="case-block case-outcomes">
            <h3 className="case-block__label">Outcomes</h3>
            <div className="case-outcomes__grid">
              {project.outcomes.map((o, i) => (
                <div className="case-outcome" key={i}>
                  <span className="case-outcome__value">{o.value}</span>
                  <span className="case-outcome__label">{o.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {galleryImages.length > 0 && (
          <ImageSlider images={galleryImages} title="Inside the product" projectTitle={project.title} />
        )}
      </Motion.div>
    </Motion.div>
  );
}

export default function CaseStudiesSection() {
  const [expanded, setExpanded] = useState(null);
  const [cardRect, setCardRect] = useState(null);
  const [opener, setOpener] = useState(null);

  // Intercept overlay back/close — close expanded card first
  useEffect(() => {
    const handler = (e) => {
      if (expanded !== null) {
        e.preventDefault();
        setExpanded(null);
      }
    };
    window.addEventListener('overlay-back', handler);
    return () => window.removeEventListener('overlay-back', handler);
  }, [expanded]);

  const openProject = useCallback((index, rect, trigger) => {
    setCardRect(rect);
    setOpener(trigger);
    setExpanded(index);
  }, []);
  const closeProject = useCallback(() => setExpanded(null), []);

  return (
    <section className="section section--dark work-section" data-section="5">
      <div className="work-section__inner">
        <h2 className="work-section__title">Selected work</h2>
        <WorkDeck projects={projects} onOpen={openProject} disabled={expanded !== null} />
      </div>

      <AnimatePresence>
        {expanded !== null && (
          <ExpandedCard
            project={projects[expanded]}
            cardRect={cardRect}
            opener={opener}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

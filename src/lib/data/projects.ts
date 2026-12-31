import { BsGithub } from 'svelte-icons-pack/bs';
import { IoNewspaper } from 'svelte-icons-pack/io';
import { LuGlobe, LuPackage } from 'svelte-icons-pack/lu';
import type { IconType } from 'svelte-icons-pack';
import { SpenglerCupLogo } from '#lib/components/icons/spengler-cup.ts';
import { SrfLogo } from '#lib/components/icons/srf.ts';
import { TwentyMinutesLogo } from '#lib/components/icons/twenty-minutes.ts';
import { media, type Media } from '#lib/media.ts';

export interface ProjectLink {
  label: string;
  /** Left out for a mention that has no page to open */
  href?: string;
  icon?: IconType;
}

export interface ProjectDemo {
  media: Media;
  description: string;
  /** CSS object-position used when the media is cropped, e.g. 'top' or 'left' */
  focus?: string;
  /** Show the whole media on this backdrop colour instead of cropping it, for media far from 16:9 */
  matte?: string;
}

export interface Project {
  id: string;
  title: string;
  /** Years I worked on it: one year, or the first and last */
  period: [from: number, to?: number];
  tags: string[];
  links?: ProjectLink[];
  awards?: string[];
  description: string;
  /** Projects with media get a full card; the others are listed as smaller projects */
  demo?: ProjectDemo;
}

export const allProjects: Project[] = [
  {
    id: 'smelt',
    title: 'smelt',
    period: [2026],
    tags: ['Rust', 'Lua', 'TUI'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/smelt',
        icon: BsGithub,
      },
      {
        label: 'Visit Site',
        href: 'https://smeltagent.dev',
        icon: LuGlobe,
      },
    ],
    description:
      'A fast, Lua-scriptable coding agent for the terminal. It installs as one small binary, uses less memory and CPU than other agents, and you reshape it with plain Lua files that reload live. It has its own terminal renderer and a Vim editor for the prompt and the transcript.',
    demo: {
      media: media('smelt.mp4'),
      description: 'smelt TUI coding assistant running in the terminal',
    },
  },
  {
    id: 'harness-lab',
    title: 'harness lab',
    period: [2026],
    tags: ['Python', 'Docker', 'Astro', 'Svelte'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/harness-lab',
        icon: BsGithub,
      },
      {
        label: 'Visit Site',
        href: 'https://leonardcser.github.io/harness-lab/',
        icon: LuGlobe,
      },
    ],
    description:
      'An open lab that compares coding agents: what they cost your machine, how they behave and how their codebases grow. A resource benchmark runs each agent in its own container against a mock model, and a black-box test suite checks their requests and tool calls.',
    demo: {
      media: media('harness-lab.png'),
      description: 'harness lab comparing Claude Code, codex, fx, omp, opencode, pi and smelt',
      focus: 'top',
    },
  },
  {
    id: 'freeze-the-moment',
    title: 'Freeze the moment',
    period: [2026],
    tags: ['PyTorch', 'three.js', 'DVC', 'HEIG-VD'],
    links: [
      {
        label: 'Spengler Cup',
        href: 'https://www.spenglercup.ch/en/news/hcds-first-goal-youve-never-seen-it',
        icon: SpenglerCupLogo,
      },
      {
        label: '20 minutes',
        href: 'https://www.20min.ch/fr/story/hockey-sur-glace-davos-a-marque-un-but-et-on-peut-le-revoir-dans-tous-les-sens-103693393',
        icon: TwentyMinutesLogo,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/datahack-heigvd/freeze-the-moment',
        icon: BsGithub,
      },
      {
        label: 'On SRF',
        icon: SrfLogo,
      },
    ],
    awards: ['1st Place Data-hack 2026'],
    description:
      'Rebuilds ice hockey goals in 3D. Stop time inside a goal and walk around it in the browser.',
    demo: {
      media: media('freeze-the-moment.mp4'),
      description: "3D replay of Filip Zadina's goal for HC Davos at the Spengler Cup 2026",
    },
  },
  {
    id: 'cursortab',
    title: 'cursortab.nvim',
    period: [2025, 2026],
    tags: ['Lua', 'Go', 'Neovim'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/cursortab/cursortab.nvim',
        icon: BsGithub,
      },
    ],
    description:
      'A Neovim plugin for edit completions and cursor position predictions. Supports custom models and integrations with Zeta and SweepAI backends.',
    demo: {
      media: media('cursortab.mp4'),
      description: 'cursortab.nvim demo showing edit completions and cursor predictions in Neovim',
      focus: 'top',
    },
  },
  {
    id: 'mlops-guide',
    title: 'A Guide To MLOps',
    period: [2023, 2026],
    tags: ['DVC', 'GCP', 'BentoML', 'LabelStudio', 'Kubernetes'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/swiss-ai-center/a-guide-to-mlops',
        icon: BsGithub,
      },
      {
        label: 'Visit Site',
        href: 'https://mlops.swiss-ai-center.ch',
        icon: LuGlobe,
      },
    ],
    description:
      'A guide to MLOps for companies and Master students. It covers training a model locally, building a pipeline to evaluate, reproduce and deploy it, and labelling new data with assisted predictions (human in the loop).',
    demo: {
      media: media('mlops-guide.png'),
      description: 'A Guide to MLOps documentation homepage showcasing the complete ML pipeline',
    },
  },
  {
    id: 'greenland-lakes',
    title: 'Greenland Supraglacial Lakes Detection',
    period: [2023],
    tags: ['MLOps', 'PyTorch', 'DVC'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/swiss-ai-center/giscup2023-resnet-unet',
        icon: BsGithub,
      },
      {
        label: 'Read Paper',
        href: 'https://dl.acm.org/doi/10.1145/3589132.3629970',
        icon: IoNewspaper,
      },
    ],
    awards: ['1st Place ACM SIGSPATIAL 2023'],
    description:
      'This project was part of a ACM SIGSPATIAL competition. We segmented supraglacial lakes in Greenland using satellite images. We worked in a team of 5 at <strong>HEIG-VD</strong> and obtained 1st place.',
    demo: {
      media: media('greenland-lakes.png'),
      description:
        'Satellite imagery showing supraglacial lake segmentation results on Greenland ice sheet',
    },
  },
  {
    id: 'dafthunk',
    title: 'Dafthunk',
    period: [2025, 2026],
    tags: ['React', 'Hono', 'Cloudflare'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/dafthunk-com/dafthunk',
        icon: BsGithub,
      },
      {
        label: 'Visit Site',
        href: 'https://dafthunk.com',
        icon: LuGlobe,
      },
    ],
    description: "A workflow execution platform built on Cloudflare's infrastructure.",
    demo: {
      media: media('dafthunk.png'),
      description: 'Dafthunk workflow execution platform interface',
    },
  },
  {
    id: 'license-plate',
    title: 'Swiss License Plate Detection',
    period: [2023, 2024],
    tags: ['MLOps', 'PyTorch', 'Kubernetes', 'DVC'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/swiss-ai-center/pytorch-license-plate-with-mlops',
        icon: BsGithub,
      },
    ],
    description:
      'This project was part of research into Machine Learning Operations (MLOps) at <strong>HEIG-VD</strong>. It is comprised of two models: one for detecting the license plate and another for recognizing the characters. The key feature is a custom license plate generator in order to train on synthetic data.',
    demo: {
      media: media('license-plate.png'),
      description: 'DVC pipeline DAG for Swiss license plate detection and OCR model training',
      matte: '#fff',
    },
  },

  {
    id: 'code-llm',
    title: 'CodeLLM',
    period: [2025, 2026],
    tags: ['PyTorch', 'C++', 'Transformers', 'Lightning', 'DVC'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/code-llm',
        icon: BsGithub,
      },
    ],
    description:
      'Training a code completion language model from scratch based on Qwen3 architecture using a custom BPE tokenizer implemented in C++. The model achieves 496 tokens/second inference on NVIDIA RTX 5070 Ti and converges to under 10 perplexity on Python code.',
    demo: {
      media: media('code-llm.png'),
      description:
        'Training metrics showing model perplexity converging below 10 on Python code dataset',
      focus: 'left',
    },
  },
  {
    id: 'fieldnode',
    title: 'FieldNode',
    period: [2026],
    tags: ['KiCad', 'PCB', 'ESP32', 'ESPHome'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/fieldnode',
        icon: BsGithub,
      },
    ],
    description:
      'Designed and hand-assembled an ESP32-based gate controller PCB with a relay output and contact sensing, integrated with Home Assistant through ESPHome.',
    demo: {
      media: media('fieldnode.webp'),
      description: 'FieldNode PCB layout showing top, bottom, and internal power routing',
    },
  },
  {
    id: 'agent-mux',
    title: 'agent-mux',
    period: [2026],
    tags: ['Go', 'TUI', 'tmux'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/agent-mux',
        icon: BsGithub,
      },
    ],
    description:
      'A TUI for multiplexing AI coding agent sessions in tmux. Lists active agent panes (Claude Code, Open Code, Gemini CLI, Codex CLI) grouped by workspace, with a live preview panel and vim-style navigation.',
    demo: {
      media: media('agent-mux.mp4'),
      description: 'agent-mux TUI showing multiplexed AI coding agent sessions in tmux',
      focus: 'top',
    },
  },
  {
    id: 'tcloc',
    title: 'tcloc',
    period: [2026],
    tags: ['Rust', 'TUI'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/tcloc',
        icon: BsGithub,
      },
      {
        label: 'crates.io',
        href: 'https://crates.io/crates/tcloc',
        icon: LuPackage,
      },
    ],
    description:
      'A fast TUI that draws a live treemap of a codebase, sized by lines of code and colored by language.',
    demo: {
      media: media('tcloc.mp4'),
      description: 'tcloc treemap of a codebase in the terminal, sized by lines of code',
    },
  },
  {
    id: 'localagent',
    title: 'localagent',
    period: [2026],
    tags: ['Go', 'Svelte', 'SQLite'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/localagent',
        icon: BsGithub,
      },
    ],
    description:
      'A personal AI agent with a web app for chat, tasks, a calendar, links and images. A Go gateway talks to any OpenAI-compatible model, a local Ollama by default, and serves the web app.',
    demo: {
      media: media('localagent.png'),
      description: 'localagent web app showing the calendar week view with tasks and time blocks',
      focus: 'left top',
    },
  },
  {
    id: 'mathsnip',
    title: 'MathSnip',
    period: [2026],
    tags: ['Swift', 'SwiftUI', 'CoreML', 'PyTorch'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/mathsnip',
        icon: BsGithub,
      },
    ],
    description:
      'A macOS menu bar app for converting mathematical equations into LaTeX and Typst formats. Uses on-device CoreML inference.',
    demo: {
      media: media('mathsnip.png'),
      description: 'MathSnip macOS menu bar app for converting mathematical equations to LaTeX',
      focus: 'top',
    },
  },
  {
    id: 'texttap',
    title: 'TextTap',
    period: [2026],
    tags: ['Swift', 'WhisperKit', 'macOS'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/texttap',
        icon: BsGithub,
      },
    ],
    description:
      'A macOS menu bar app for hands-free voice-to-text dictation. Uses on-device Whisper speech recognition with automatic silence detection.',
    demo: {
      media: media('texttap.mp4'),
      description: 'TextTap demo showing voice-to-text dictation with cursor indicator',
    },
  },
  {
    id: 'memsched',
    title: 'MEMsched',
    period: [2024, 2026],
    tags: ['Typescript', 'SvelteKit', 'Stripe', 'SQLite', 'Cloudflare'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/memsched/memsched',
        icon: BsGithub,
      },
      {
        label: 'Visit Site',
        href: 'https://memsched.com',
        icon: LuGlobe,
      },
    ],
    description:
      'Built an online platform to create live widgets for users to share their progress with the world.',
    demo: {
      media: media('memsched.mp4'),
      description: 'MEMsched platform demo showing live widget creation and progress tracking',
      focus: 'top',
    },
  },
  {
    id: 'commit',
    title: 'commit.',
    period: [2025],
    tags: ['Figma', 'Expo', 'Hono', 'Stripe', 'Cloudflare', 'HEIG-VD'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/getcommitapp/commit',
        icon: BsGithub,
      },
      {
        label: 'Visit Site',
        href: 'https://commit.leo-c50.workers.dev',
        icon: LuGlobe,
      },
    ],
    description:
      'Developed an application for creating goals with money on the line. We built the project in 3 weeks during the PDG (projet de groupe) class at <strong>HEIG-VD</strong> in a group of 4.',
    demo: {
      media: media('commit.mp4'),
      description: 'commit. app demo showing goal creation with financial accountability feature',
      focus: 'top',
    },
  },
  {
    id: 'scrapeout',
    title: 'Scrapeout',
    period: [2021],
    tags: ['Typescript', 'SCSS', 'Django', 'Terraform', 'Docker', 'AWS', 'PostgreSQL', 'Neo4j'],
    awards: ['1st Place Hackathon', 'AWS Certified'],
    description:
      'Built a platform for businesses to identify conflict of interest in their data in order to take more informed decisions. Neo4j was used extensively to model complex graph relations.',
    demo: {
      media: media('scrapeout.mp4'),
      description:
        'Scrapeout platform demo displaying conflict of interest graph visualization with Neo4j',
    },
  },
  {
    id: 'slither-rl',
    title: 'Slither.io RL',
    period: [2021],
    tags: ['Tensorflow', 'Selenium', 'OpenCV'],
    description:
      'Created a neural network to play the game Slither.io. The agent was trained using A2C (actor to critic) reinforcement learning. The agent was able to collect food and avoid other snakes.',
    demo: {
      media: media('slither-rl.mp4'),
      description:
        'Reinforcement learning agent playing Slither.io, collecting food and avoiding collisions',
    },
  },
  {
    id: 'pacman',
    title: 'Pac-Man',
    period: [2020],
    tags: ['Java', 'EPFL'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/CS107-MP2-2020-V2',
        icon: BsGithub,
      },
    ],
    awards: ['1st Place EPFL'],
    description:
      'Remake of the classic Pacman game. This project was done in a team of 2 for the Introduction to Programming (CS-107) course at <strong>EPFL</strong>.<br />It includes all ghosts and their AI, a map editor, a leaderboard system, custom menu and more.',
    demo: {
      media: media('pacman.mp4'),
      description: 'Pac-Man remake gameplay showing ghost AI behavior and custom level design',
      matte: '#000',
    },
  },
  {
    id: 'intermcp',
    title: 'intermcp',
    period: [2026],
    tags: ['Go', 'MCP'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/intermcp',
        icon: BsGithub,
      },
    ],
    description:
      'An MCP server that lets Claude Code agents in separate sessions find and message each other in real time.',
  },
  {
    id: 'mcp-nvim-lsp',
    title: 'nvim-lsp-mcp',
    period: [2025],
    tags: ['Lua', 'Go'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/nvim-lsp-mcp',
        icon: BsGithub,
      },
    ],
    description:
      'An MCP server that gives coding agents the LSP diagnostics of a running Neovim, over RPC.',
  },
  {
    id: 'wpm-tracker',
    title: 'wpm-tracker.nvim',
    period: [2025],
    tags: ['Lua', 'Neovim'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/wpm-tracker.nvim',
        icon: BsGithub,
      },
    ],
    description:
      'A Neovim plugin for measuring typing speed with granular tracking. Distinguishes between unassisted keystrokes and AI-enhanced input, exports session data to CSV, and provides lualine integration.',
  },
  {
    id: 'nvim-tree-crossclip',
    title: 'nvim-tree-crossclip.nvim',
    period: [2025],
    tags: ['Lua', 'Neovim'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/nvim-tree-crossclip.nvim',
        icon: BsGithub,
      },
    ],
    description:
      'A persistent clipboard plugin for nvim-tree.lua. Allows file copy/cut/paste operations to survive across Neovim sessions by storing selections to disk.',
  },
  {
    id: 'web-mcp',
    title: 'web-mcp',
    period: [2025],
    tags: ['Go', 'MCP'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/leonardcser/web-mcp',
        icon: BsGithub,
      },
    ],
    description: 'A Model Context Protocol server providing web search and content retrieval.',
  },
];

export const featuredProjectIds = ['smelt', 'harness-lab', 'cursortab', 'mlops-guide'];

export function getFeaturedProjects(): Project[] {
  return featuredProjectIds
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is Project => p !== undefined);
}

export function getAllProjects(): Project[] {
  return allProjects;
}

// Project categories for filtering (by project ID)
export interface ProjectCategory {
  /** Used in links, e.g. `/projects?area=ai` */
  id: string;
  name: string;
  /** What a visitor finds there, in a few words */
  summary: string;
  projectIds: string[];
}

/** Broad areas a visitor can browse by; a project may sit in more than one. */
export const projectCategories: ProjectCategory[] = [
  {
    id: 'ai',
    name: 'AI & ML',
    summary: 'Models, MLOps and AI tooling',
    projectIds: [
      'smelt',
      'harness-lab',
      'freeze-the-moment',
      'cursortab',
      'mlops-guide',
      'greenland-lakes',
      'license-plate',
      'code-llm',
      'mathsnip',
      'texttap',
      'slither-rl',
      'localagent',
    ],
  },
  {
    id: 'tools',
    name: 'Developer tools',
    summary: 'Coding agents, TUIs, Neovim plugins and MCP servers',
    projectIds: [
      'smelt',
      'harness-lab',
      'cursortab',
      'agent-mux',
      'tcloc',
      'intermcp',
      'mcp-nvim-lsp',
      'web-mcp',
      'wpm-tracker',
      'nvim-tree-crossclip',
    ],
  },
  {
    id: 'web',
    name: 'Web',
    summary: 'Platforms and web apps',
    projectIds: ['freeze-the-moment', 'dafthunk', 'memsched', 'commit', 'scrapeout'],
  },
  {
    id: 'apps',
    name: 'Apps & hardware',
    summary: 'Desktop and mobile apps, and hardware',
    projectIds: ['mathsnip', 'texttap', 'commit', 'fieldnode'],
  },
  {
    id: 'games',
    name: 'Games',
    summary: 'A game remake and a game-playing agent',
    projectIds: ['pacman', 'slither-rl'],
  },
];

/** "2025" or "2025-2026" */
export function formatPeriod([from, to]: Project['period']): string {
  return to && to !== from ? `${from}-${to}` : `${from}`;
}

// Utility: compute figure numbers for projects with demos
export function computeFigureNumbers(projects: Project[]): Map<string, number> {
  const numbers = new Map<string, number>();
  let counter = 0;
  for (const project of projects) {
    if (project.demo) {
      numbers.set(project.id, ++counter);
    }
  }
  return numbers;
}

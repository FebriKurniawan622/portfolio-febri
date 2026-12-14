"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  ShieldCheck,
  Terminal,
  Code2,
  Cpu,
  Layers,
  Mail,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectModal, ProjectItem } from "@/components/ProjectModal";

const PROJECTS: ProjectItem[] = [
  {
    id: "simoi",
    title: "SIMOI — Sistem Manajemen Operasional Internal",
    category: "Enterprise Operations",
    period: "2026",
    summary:
      "Sistem operasional internal terpusat untuk mengelola HRIS, penggajian, slip gaji, pengarsipan dokumen, inventaris, dan invoicing pelanggan dengan kontrol akses RBAC serta audit log.",
    highlights: [
      "Autentikasi multi-role (superadmin, hr_finance, warehouse) dan endpoint log aktivitas (/api/logs).",
      "Pengelolaan arsip dokumen terstruktur dan modul operasional internal berbasis database relasional.",
      "Antarmuka dashboard responsif dengan sidebar kolapsibel dan alur kerja terintegrasi.",
    ],
    stack: ["Node.js", "Express", "MySQL", "RBAC", "REST API"],
    repoUrl: "https://github.com/FebriKurniawan622/simoi",
  },
  {
    id: "siwila",
    title: "SIWILA — Sistem Pendaftaran Wisuda Polinela",
    category: "Web System",
    period: "Sep 2025 – Jan 2026",
    summary:
      "Aplikasi web pengelolaan data wisuda pada Politeknik Negeri Lampung yang dibangun dengan arsitektur web standar, diuji menggunakan Black Box Testing, dan dilengkapi rencana pemeliharaan.",
    highlights: [
      "Manajemen data wisuda terstruktur dengan antarmuka web berbasis HTML, CSS, dan JavaScript.",
      "Validasi fungsionalitas menyeluruh melalui skenario Black Box Testing.",
      "Penyusunan rencana pemeliharaan sistem berkelanjutan.",
    ],
    stack: ["Node.js", "Express.js", "MySQL", "JavaScript", "HTML/CSS"],
  },
  {
    id: "web-tanpa-iklan",
    title: "Web Tanpa Iklan — Video Stream Extractor",
    category: "Automation & Web",
    period: "Nov 2026",
    summary:
      "Aplikasi web Node.js yang memanfaatkan Puppeteer dan Tesseract.js OCR untuk mengekstrak tautan aliran video dari input manual maupun gambar OCR agar dapat diputar tanpa gangguan iklan.",
    highlights: [
      "Ekstraksi otomatis berbasis headless browser Puppeteer serta pengenalan teks gambar via Tesseract OCR.",
      "Penanganan error peluncuran browser, konteks eksekusi, CORS, dan parsing playlist.",
      "Mendukung deployment web service serta uji coba lintas lingkungan termasuk Termux.",
    ],
    stack: ["Node.js", "Puppeteer", "Tesseract.js", "JavaScript"],
    repoUrl: "https://github.com/FebriKurniawan622/web-tanpa-iklan",
  },
  {
    id: "game-hub",
    title: "Game Hub — Interactive Browser Games",
    category: "Interactive Web",
    period: "Oct 2026",
    summary:
      "Portal permainan interaktif berbasis browser dengan sistem koin virtual yang menyatukan berbagai permainan papan, kasino mini, dan simulasi dalam satu antarmuka web.",
    highlights: [
      "Mencakup catur, ludo, monopoli, ular tangga, plinko, roulette, coin flip, dice roll, dan rocket guessing.",
      "Mekanika taruhan koin virtual terpusat serta logika permainan modular.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Game Logic"],
    repoUrl: "https://github.com/FebriKurniawan622/game-hub",
  },
  {
    id: "desktop-ai-tools",
    title: "CloneLauncher, ChessBot & Local AI Agent",
    category: "Desktop, AI & Automation",
    period: "Sep – Oct 2026",
    summary:
      "Rangkaian utilitas teknis lintas bahasa: peluncur multi-profil aplikasi Windows berbasis C# .NET 8, bot otomasi catur dengan Stockfish/OpenCV/OCR, serta antarmuka agen AI lokal dengan Ollama.",
    highlights: [
      "CloneLauncher (.NET 8 WinForms) untuk menjalankan profil aplikasi terisolasi di Windows.",
      "ChessBot berbasis Python yang mengintegrasikan Stockfish, OpenCV, dan Tesseract OCR.",
      "Agen AI lokal menggunakan Streamlit, Ollama, DuckDuckGo search, dan Wikipedia.",
    ],
    stack: ["C# .NET 8", "Python", "Ollama", "OpenCV", "Stockfish"],
  },
];

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const simoi = PROJECTS[0];
  const siwila = PROJECTS[1];
  const webTanpaIklan = PROJECTS[2];
  const gameHub = PROJECTS[3];
  const desktopAi = PROJECTS[4];

  return (
    <main className="min-h-screen bg-[#09090B] px-4 py-12 text-zinc-100 selection:bg-blue-500/30 selection:text-blue-200 md:px-8 lg:py-20">
      <div className="fixed inset-0 -z-10 h-full w-full bg-[#09090B] bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-size-[24px_24px] opacity-30" />

      <div className="mx-auto max-w-6xl space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-8"
          >
            <SpotlightCard
              spotlightColor="rgba(59, 130, 246, 0.15)"
              className="flex h-full flex-col justify-between p-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Open to Full-Stack &amp; Security Roles
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Febri Kurniawan
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                  Full Stack Vibe Code Develpoer &amp; Cybersecurity Enthusiast. Membangun
                  sistem web operasional yang tangguh, otomasi cerdas, serta
                  mengamankan infrastruktur aplikasi dari kerentanan modern.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  Eksplorasi Proyek
                </a>
                <a
                  href="https://github.com/FebriKurniawan622"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <GitBranch className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="/CV_Febri_Kurniawan.pdf"
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <FileText className="h-4 w-4" />
                  Unduh CV
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-4"
          >
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.14)"
              className="flex h-full flex-col justify-between bg-linear-to-b from-blue-950/30 to-zinc-900/50 p-7"
            >
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="text-xs font-medium tracking-wider text-blue-400 uppercase">
                  Cybersecurity Experience • Feb–Jul 2026
                </div>
                <h2 className="text-xl font-semibold text-white">
                  PT Teknologi Server Indonesia (X-code)
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Konfigurasi ModSecurity WAF dengan OWASP CRS, pemantauan Wazuh
                  SIEM, pengujian SQL injection dan XSS pada Apache2, simulasi
                  PPDIOO di VirtualBox, serta pemantauan VPS dan CTF.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Wazuh SIEM", "ModSecurity", "OWASP CRS", "Pentesting"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/5 bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        <div id="projects" className="pt-4">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-200">
              Featured Projects
            </h2>
            <span className="text-xs text-zinc-500">
              Klik kartu untuk melihat detail
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <SpotlightCard
              onClick={() => setSelectedProject(simoi)}
              spotlightColor="rgba(59, 130, 246, 0.16)"
              className="flex flex-col justify-between p-7 md:col-span-7"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
                    {simoi.category}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-zinc-400 transition group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {simoi.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {simoi.summary}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {simoi.stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-zinc-950/60 px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard
              onClick={() => setSelectedProject(siwila)}
              spotlightColor="rgba(168, 85, 247, 0.16)"
              className="flex flex-col justify-between p-7 md:col-span-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
                    {siwila.category}
                  </span>
                  <span className="text-xs text-zinc-500">Polinela</span>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {siwila.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {siwila.summary}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {siwila.stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-zinc-950/60 px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard
              onClick={() => setSelectedProject(webTanpaIklan)}
              spotlightColor="rgba(245, 158, 11, 0.16)"
              className="flex flex-col justify-between p-6 md:col-span-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <Terminal className="h-5 w-5 text-amber-400" />
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {webTanpaIklan.title}
                </h3>
                <p className="text-sm text-zinc-400">{webTanpaIklan.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {webTanpaIklan.stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard
              onClick={() => setSelectedProject(gameHub)}
              spotlightColor="rgba(16, 185, 129, 0.16)"
              className="flex flex-col justify-between p-6 md:col-span-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <Layers className="h-5 w-5 text-emerald-400" />
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {gameHub.title}
                </h3>
                <p className="text-sm text-zinc-400">{gameHub.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {gameHub.stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard
              onClick={() => setSelectedProject(desktopAi)}
              spotlightColor="rgba(34, 211, 238, 0.16)"
              className="flex flex-col justify-between p-6 md:col-span-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <Cpu className="h-5 w-5 text-cyan-400" />
                  <Code2 className="h-4 w-4 text-zinc-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {desktopAi.title}
                </h3>
                <p className="text-sm text-zinc-400">{desktopAi.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {desktopAi.stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-12">
          <SpotlightCard className="p-7 md:col-span-7">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-400 uppercase">
              Core Technologies &amp; Tools
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div>
                <p className="font-medium text-white">Web &amp; Backend</p>
                <p className="mt-1 text-zinc-400">
                  Next.js, React, Node.js, Express, Tailwind CSS, MySQL, Php, Laravel, Javascript, HTML, CSS
                </p>
              </div>
              <div>
                <p className="font-medium text-white">Security &amp; Infra</p>
                <p className="mt-1 text-zinc-400">
                  Wazuh SIEM, ModSecurity WAF, Linux, Apache2, Git
                </p>
              </div>
              <div>
                <p className="font-medium text-white">Automation &amp; Desktop</p>
                <p className="mt-1 text-zinc-400">
                  Python, Puppeteer, C# (.NET 8), OpenCV, ADB
                </p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            spotlightColor="rgba(59, 130, 246, 0.18)"
            className="flex flex-col justify-between bg-linear-to-br from-zinc-900 to-zinc-950 p-7 md:col-span-5"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">
                Mari Berkolaborasi
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Tertarik berdiskusi mengenai pengembangan perangkat lunak,
                otomasi, atau keamanan sistem?
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=febrikurniawan0998@gmail.com&su=Kolaborasi%20Proyek%20%2F%20Peluang%20Kerja"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" />
                Hubungi via Email
              </a>
            </div>
          </SpotlightCard>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
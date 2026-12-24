'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowDownRight, FileDown, Mail, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { profile, projects } from '@/lib/portfolio-data'
import { Bench3D, type BenchBoardId } from '@/components/bench-3d'
import { cn } from '@/lib/utils'

type Board = {
  id: BenchBoardId
  tab: string
  name: string
  core: string
  clock: string
  signal: string
  projectTitle?: string
}

const boards: Board[] = [
  {
    id: 'stm32f103',
    tab: 'Blue Pill',
    name: 'STM32F103C8T6',
    core: 'ARM Cortex-M3',
    clock: '72 MHz',
    signal: 'I²C · FreeRTOS',
    projectTitle: 'BCA182 Multisensor Room Monitor',
  },
  {
    id: 'stm32f407',
    tab: 'RT-Spark',
    name: 'STM32F407ZGT6',
    core: 'ARM Cortex-M4',
    clock: '168 MHz',
    signal: 'SPI · FreeRTOS',
    projectTitle: 'BCA182 Personal MP3 Player & Tone Sequencer',
  },
  {
    id: 'esp32',
    tab: 'ESP32',
    name: 'ESP32-WROOM-32',
    core: 'Xtensa dual-core',
    clock: '240 MHz',
    signal: 'I²C · Wi-Fi',
    projectTitle: 'O.I.N.K. — Swine Thermal Fever Surveillance',
  },
  {
    id: 'arduinoUno',
    tab: 'Arduino Uno',
    name: 'ATmega328P',
    core: '8-bit AVR',
    clock: '16 MHz',
    signal: 'UART · PWM',
    projectTitle: 'Line Following Robot',
  },
  {
    id: 'raspberryPi',
    tab: 'Raspberry Pi',
    name: 'Raspberry Pi 4 Model B',
    core: 'Quad Cortex-A72',
    clock: '1.5 GHz',
    signal: '40-pin GPIO · Linux',
    projectTitle: 'Thesis — Raspberry Pi Project',
  },
]

export function Hero() {
  const [boardId, setBoardId] = useState<BenchBoardId>('stm32f103')
  const board = boards.find((entry) => entry.id === boardId) ?? boards[0]
  const boardProject = boards.find((entry) => entry.id === boardId)?.projectTitle
    ? projects.find((project) => project.title === boards.find((entry) => entry.id === boardId)?.projectTitle)
    : undefined

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-12 sm:pt-32 md:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]">
        <div className="quadrille absolute inset-0" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="nb-chip nb-chip-primary">{profile.role}</span>
            <span className="nb-chip nb-chip-accent">MSU-IIT · Iligan City</span>
          </motion.div>

          <div className="mt-6 flex items-end gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, rotate: -10, scale: 0.86 }}
              animate={{ opacity: 1, rotate: -3, scale: 1 }}
              whileHover={{ rotate: 0, scale: 1.04, y: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.05 }}
              className="photo-print relative hidden shrink-0 rounded-[3px] p-2 sm:block"
            >
              <span aria-hidden className="tape absolute -top-2.5 left-7 z-10 h-5 w-16 rounded-[2px] [transform:rotate(-4deg)]" />
              <Image
                src="/profile.jpg"
                alt={profile.fullName}
                width={132}
                height={132}
                priority
                sizes="132px"
                className="aspect-square w-[118px] object-cover object-[50%_15%] sm:w-[132px]"
              />
            </motion.div>
            <div className="min-w-0">
              <motion.p
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="meta mb-2"
              >
                FIELD NOTES / JOAL
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-7xl"
              >
                {profile.name}
              </motion.h1>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-5 font-display text-lg font-extrabold text-primary sm:text-xl"
          >
            {profile.subRole}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-3 max-w-[58ch] text-base leading-relaxed text-foreground/85 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="nb-btn nb-btn-primary">
              <span>Explore selected work</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="nb-btn">
              <Mail className="size-4" aria-hidden="true" />
              <span>Contact</span>
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-bold underline decoration-2 underline-offset-4 hover:text-primary">
              <FileDown className="size-4" aria-hidden="true" />
              <span>Résumé</span>
            </a>
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-bold underline decoration-2 underline-offset-4 hover:text-primary">
              <FileDown className="size-4" aria-hidden="true" />
              <span>Academic CV</span>
            </a>
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t-2 border-foreground pt-4">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {profile.location}
            </p>
            <div className="flex items-center gap-2">
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="nb-card flex size-10 items-center justify-center" aria-label="GitHub profile">
                <GithubIcon className="size-4" />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="nb-card flex size-10 items-center justify-center" aria-label="LinkedIn profile">
                <LinkedinIcon className="size-4" />
              </a>
              <a href={profile.socials.email} className="nb-card flex size-10 items-center justify-center" aria-label="Email Joseph">
                <Mail className="size-4" />
              </a>
            </div>
          </div>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
            {profile.status} · {profile.institution}
          </p>
        </div>

        {/* Compact, playful bench: 3D board + sourced specifications. */}
        <motion.div
          id="telemetry"
          initial={{ opacity: 0, y: 18, rotate: 1.4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.12 }}
          className="min-w-0 scroll-mt-28"
        >
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="meta">3D BOARD / SIMULATED</p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Pocket bench</h2>
            </div>
            <span className="nb-chip nb-chip-accent">tilt to inspect</span>
          </div>

          <div className="nb-card-lg relative overflow-hidden p-3 sm:p-4">
            <span aria-hidden className="tape absolute -top-2 left-10 z-10 h-5 w-20 rounded-[2px] [transform:rotate(-3deg)]" />
            <div className="relative overflow-hidden rounded-[4px] border-2 border-foreground bg-secondary/50">
              <div className="quadrille pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative h-[190px] sm:h-[230px]">
                <Bench3D variant={board.id} />
              </div>
              <div className="flex items-center justify-between gap-2 border-t-2 border-foreground bg-card px-3 py-2">
                <span className="meta">3D board model · not live hardware data</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-olive">
                  <span className="size-2 rounded-full bg-olive" />
                  INTERACTIVE
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a board model">
              {boards.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setBoardId(entry.id)}
                  aria-pressed={boardId === entry.id}
                  className={cn(
                    'nb-btn nb-btn-sm shrink-0',
                    boardId === entry.id && 'nb-pressed',
                  )}
                >
                  {entry.tab}
                  {boardId === entry.id && <span aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ['chip', board.name],
                ['core', board.core],
                ['clock', board.clock],
                ['bus', board.signal],
              ].map(([label, value]) => (
                <div key={label} className="border-t-2 border-foreground/35 pt-1.5">
                  <p className="meta text-[10px] uppercase">{label}</p>
                  <p className="mt-0.5 text-xs font-bold leading-snug">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 border-t-2 border-foreground pt-3">
              <p className="min-w-0 text-xs text-muted-foreground">
                {boardProject ? (
                  <>From <span className="font-bold text-foreground">{boardProject.title}</span></>
                ) : (
                  <span>Board model · no published project yet</span>
                )}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

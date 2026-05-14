import type { ComponentType } from "react"
import { Link, Route, Routes } from "react-router-dom"

import Metronome from "@/components/tools/Metronome"
import RandomNoteGenerator from "@/components/tools/RandomNoteGenerator"
import Tuner from "@/components/tools/Tuner"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import ABCsPage from "@/pages/exercises/ABCsPage"
import ChordBuilderPage from "@/pages/exercises/ChordBuilderPage"
import ChordsPage from "@/pages/exercises/ChordsPage"
import IntervalsPage from "@/pages/exercises/IntervalsPage"
import ModalVampsPage from "@/pages/exercises/ModalVampsPage"
import ModesPage from "@/pages/exercises/ModesPage"
import NoteFindingPage from "@/pages/exercises/NoteFindingPage"
import NoteNamingPage from "@/pages/exercises/NoteNamingPage"
import NoteRecognitionPage from "@/pages/exercises/NoteRecognitionPage"

type PracticeTool = {
  type: "tool"
  id: string
  label: string
  component: ComponentType
}

type PracticeExercise = {
  type: "exercise"
  id: string
  label: string
  path: string
}

type PracticeSection = {
  title: string
  description: string
  items: Array<PracticeTool | PracticeExercise>
}

const practiceSections: PracticeSection[] = [
  {
    title: "Tools",
    description: "Quick utility helpers for daily practice.",
    items: [
      { type: "tool", id: "metronome", label: "Metronome", component: Metronome },
      { type: "tool", id: "tuner", label: "Tuner", component: Tuner },
      {
        type: "tool",
        id: "random-note-generator",
        label: "Random note generator",
        component: RandomNoteGenerator,
      },
    ],
  },
  {
    title: "Instrument exercises",
    description: "Hands-on drills for learning the instrument.",
    items: [
      { type: "exercise", id: "chord-builder", label: "Chord builder", path: "/exercises/chord-builder" },
      { type: "exercise", id: "abcs", label: "ABCs", path: "/exercises/abcs" },
      {
        type: "exercise",
        id: "note-recognition",
        label: "Note recognition",
        path: "/exercises/note-recognition",
      },
      { type: "exercise", id: "note-finding", label: "Note finding", path: "/exercises/note-finding" },
      { type: "exercise", id: "note-naming", label: "Note naming", path: "/exercises/note-naming" },
    ],
  },
  {
    title: "Ear training",
    description: "Listening exercises for stronger musical intuition.",
    items: [
      { type: "exercise", id: "modes", label: "Modes", path: "/exercises/modes" },
      { type: "exercise", id: "chords", label: "Chords", path: "/exercises/chords" },
      { type: "exercise", id: "intervals", label: "Intervals", path: "/exercises/intervals" },
    ],
  },
  {
    title: "Harmonic exercises",
    description: "Harmony-focused prompts and practice ideas.",
    items: [
      { type: "exercise", id: "modal-vamps", label: "Modal vamps", path: "/exercises/modal-vamps" },
    ],
  },
]

const exerciseRoutes = [
  { path: "/exercises/chord-builder", element: <ChordBuilderPage /> },
  { path: "/exercises/abcs", element: <ABCsPage /> },
  { path: "/exercises/note-recognition", element: <NoteRecognitionPage /> },
  { path: "/exercises/note-finding", element: <NoteFindingPage /> },
  { path: "/exercises/note-naming", element: <NoteNamingPage /> },
  { path: "/exercises/modes", element: <ModesPage /> },
  { path: "/exercises/chords", element: <ChordsPage /> },
  { path: "/exercises/intervals", element: <IntervalsPage /> },
  { path: "/exercises/modal-vamps", element: <ModalVampsPage /> },
]

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {exerciseRoutes.map((route) => (
        <Route path={route.path} element={route.element} key={route.path} />
      ))}
    </Routes>
  )
}

function HomePage() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto flex max-w-3xl flex-col gap-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">practicePal</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Practice tools, organized simply.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            A minimal starting point for music tools and exercises. Pick a category to see what is coming next.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Practice menu</CardTitle>
            <CardDescription>
              Each dropdown opens to show its tools and exercises as individual checkbox rows.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {practiceSections.map((section) => (
                <AccordionItem value={section.title} key={section.title}>
                  <AccordionTrigger>
                    <span>
                      <span className="block text-base font-semibold">{section.title}</span>
                      <span className="mt-1 block text-sm font-normal text-muted-foreground">{section.description}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="divide-y rounded-lg border bg-background">
                      {section.items.map((item) => (
                        <PracticeRow item={item} key={item.id} />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

function PracticeRow({ item }: { item: PracticeTool | PracticeExercise }) {
  const checkboxId = `practice-${item.id}`

  if (item.type === "tool") {
    const ToolComponent = item.component

    return (
      <div className="flex items-center gap-3 px-4 py-3 text-sm font-medium">
        <Checkbox id={checkboxId} aria-label={`Select ${item.label}`} />
        <label htmlFor={checkboxId} className="cursor-pointer">
          <ToolComponent />
        </label>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 text-sm font-medium">
      <Checkbox id={checkboxId} aria-label={`Select ${item.label}`} />
      <Link
        to={item.path}
        className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {item.label}
      </Link>
    </div>
  )
}

export default App

type ExercisePageProps = {
  name: string
}

function ExercisePage({ name }: ExercisePageProps) {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight">{name}</h1>
    </main>
  )
}

export default ExercisePage

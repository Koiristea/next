interface ChapterPageProps {
  params: {
    courseSlug: string
    chapterSlug: string
  }
}

export default function ChapterPage({ params }: ChapterPageProps) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Capítulo: {params.chapterSlug}
      </h1>
      <p className="text-muted-foreground mb-4">Curso: {params.courseSlug}</p>
      {/* Contenido del capítulo */}
    </div>
  )
}

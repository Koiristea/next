interface TeacherCoursePageProps {
  params: {
    courseId: string
  }
}

export default function TeacherCoursePage({ params }: TeacherCoursePageProps) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Editar Curso</h1>
      <p className="text-muted-foreground mb-4">
        ID del curso: {params.courseId}
      </p>
      {/* Formulario de edición del curso */}
    </div>
  )
}

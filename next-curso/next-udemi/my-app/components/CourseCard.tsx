interface CourseCardProps {
  title: string
  description: string
  imageUrl?: string
  price?: number
  instructor: string
  onClick?: () => void
}

export default function CourseCard({
  title,
  description,
  imageUrl,
  price,
  instructor,
  onClick,
}: CourseCardProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      role="button"
      tabIndex={0}
    >
      {imageUrl && (
        <div className="w-full h-48 bg-gray-200 rounded-lg mb-4">
          {/* Imagen del curso */}
        </div>
      )}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">Por: {instructor}</span>
        {price && (
          <span className="text-lg font-bold text-green-600">${price}</span>
        )}
      </div>
    </div>
  )
}

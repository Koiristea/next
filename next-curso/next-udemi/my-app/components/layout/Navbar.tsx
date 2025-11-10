import { ReactNode } from "react"

interface NavbarProps {
  children?: ReactNode
}

export default function Navbar({ children }: NavbarProps) {
  return (
    <nav className="h-16 bg-white border-b shadow-sm px-4 flex items-center justify-between">
      <div className="font-bold text-xl">Curso Academia</div>
      <div className="flex items-center gap-4">{children}</div>
    </nav>
  )
}

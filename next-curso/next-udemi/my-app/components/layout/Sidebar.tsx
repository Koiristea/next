import { ReactNode } from "react"

interface SidebarProps {
  children?: ReactNode
}

export default function Sidebar({ children }: SidebarProps) {
  return (
    <aside className="w-64 bg-gray-50 border-r min-h-screen p-4">
      <div className="space-y-4">{children}</div>
    </aside>
  )
}

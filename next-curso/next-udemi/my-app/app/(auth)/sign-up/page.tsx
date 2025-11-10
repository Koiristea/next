import { SignUp } from "@clerk/nextjs"
import React from "react"

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="font-semibold text-4xl">Join us! 🚀</h1>
      <p className="text-xl">Create your account to get started</p>

      <SignUp routing="hash" />
    </div>
  )
}

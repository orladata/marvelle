import { SignUp } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function SignUpPage() {
  return (
    <div className="mx-auto flex min-h-[70svh] w-full items-center justify-center px-4 py-16">
      <Suspense>
        <SignUp />
      </Suspense>
    </div>
  )
}

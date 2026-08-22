import { Outlet } from 'react-router'

import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'

export function PublicLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-zinc-50 text-zinc-800">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

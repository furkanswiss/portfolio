import { site } from '@/lib/site'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-2xl font-semibold">About</h2>
      <p className="mt-4 max-w-2xl">{site.about}</p>
    </section>
  )
}

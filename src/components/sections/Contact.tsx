import { site } from '@/lib/site'

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-4">
        Placeholder contact section. Reach me at{' '}
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>
        .
      </p>
    </section>
  )
}

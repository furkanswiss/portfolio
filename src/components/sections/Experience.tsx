import { site } from '@/lib/site'

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-2xl font-semibold">Experience</h2>
      <ul className="mt-6 space-y-6">
        {site.experience.map((item) => (
          <li key={`${item.company}-${item.period}`}>
            <h3 className="font-medium">{item.role}</h3>
            <p className="text-sm">
              {item.company} · {item.period}
            </p>
            <p className="mt-2">{item.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

import { site } from '@/lib/site'

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-2xl font-semibold">Skills</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {site.skills.map((skill) => (
          <li key={skill} className="border px-3 py-1 text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

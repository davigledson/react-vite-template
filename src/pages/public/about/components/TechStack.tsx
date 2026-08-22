const technologies = [
  'React 19',
  'TypeScript',
  'Vite 8',
  'Tailwind CSS v4',
  'React Router v7',
  'TanStack Query v5',
  'Axios',
]

export function TechStack() {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          {tech}
        </li>
      ))}
    </ul>
  )
}

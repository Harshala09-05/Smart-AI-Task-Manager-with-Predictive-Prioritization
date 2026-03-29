export function Home() {
  return (
    <main
      id="main-content"
      className="flex-1 px-4 py-6 sm:px-6 lg:px-8"
      tabIndex={-1}
    >
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome
        </h1>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          This layout is built mobile-first: use the menu control in the navbar to
          open the sidebar on small screens. From large breakpoints up, the sidebar
          stays in the document flow and you can collapse it to icons using the
          control in the navbar.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            'Navbar fixed to the top on all viewports',
            'Sidebar drawer on small screens; inline on lg+',
            'Collapsible sidebar width on desktop',
            'Main region scrolls with flexible width',
          ].map((item) => (
            <li
              key={item}
              className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700 shadow-sm transition-colors duration-200 ease-out dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

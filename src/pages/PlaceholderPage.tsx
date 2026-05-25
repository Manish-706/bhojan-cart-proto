interface PlaceholderPageProps {
  title: string
  description?: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[var(--radius-card)] border border-border bg-bg-card p-12 text-center">
      <h2 className="text-2xl font-medium text-text-primary">{title}</h2>
      <p className="mt-2 max-w-md text-[15px] text-text-muted">
        {description ?? 'This section is ready for your team to build out.'}
      </p>
    </div>
  )
}

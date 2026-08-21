export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background py-7">
      <div className="section-shell flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {currentYear} Aldi Setiawan. All rights reserved.</p>
        <p>Designed and engineered with intent.</p>
      </div>
    </footer>
  )
}

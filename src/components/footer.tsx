export const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-surface">
      <div className="page-container flex items-center justify-between gap-4 py-6 text-xs text-secondary">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="text-sm font-semibold text-primary">Reswork</span>
          <span>© 2026 Reswork Resume Builder</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Help</span>
        </div>
      </div>
    </footer>
  )
}

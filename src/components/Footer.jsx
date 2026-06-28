function Footer() {
  return (
    <footer className="border-t border-line mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-display font-semibold">
          <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
            <path d="M9 9L16 23L23 9" stroke="#7DF9C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          VeloX
        </div>
        <p className="text-muted text-sm">© 2026 VeloX Motors. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer

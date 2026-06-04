const PrintButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center rounded-full border border-forest/15 bg-white px-4 py-2 text-sm font-medium text-forest shadow-sm transition hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
    >
      Print / Save as PDF
    </button>
  )
}

export default PrintButton

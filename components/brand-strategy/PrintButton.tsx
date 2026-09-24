'use client'

import { Download } from 'lucide-react'

// Opens the browser print dialog. Choose "Save as PDF" as the destination.
export default function PrintButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      <Download size={14} strokeWidth={3} />
      Download PDF
    </button>
  )
}

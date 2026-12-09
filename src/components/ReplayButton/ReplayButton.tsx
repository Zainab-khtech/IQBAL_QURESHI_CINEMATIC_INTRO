import { RotateCcw } from 'lucide-react'
export default function ReplayButton({ onReplay }: { onReplay: () => void }) {
  return (
    <button type="button" className="ctrl replay-btn" onClick={onReplay}>
      <RotateCcw size={14} aria-hidden="true" /> VIEW INTRO AGAIN
    </button>
  )
}

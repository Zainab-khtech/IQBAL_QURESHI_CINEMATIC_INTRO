import { branding } from '../../config/branding'
export default function NameReveal() {
  return (
    <div className="name-wrap">
      <h1 className="name" aria-label={branding.name}>
        {[...branding.name].map((c, i) => <span key={i} className="nl" aria-hidden="true">{c}</span>)}
        <div className="name-sweep" />
      </h1>
    </div>
  )
}

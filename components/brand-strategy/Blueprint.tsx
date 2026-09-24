// The client-facing Brand Blueprint. Pure render, no hooks, so it works in
// server pages (public link) and in the admin preview.

import styles from './brand.module.css'
import { brandFontVars } from './fonts'
import { COPY } from '@/lib/brand-strategy/copy'
import { sectionHasContent } from '@/lib/brand-strategy/sections'
import type { StrategySection } from '@/lib/brand-strategy/types'
import PrintButton from './PrintButton'

type Props = {
  clientName: string
  title: string | null
  sections: StrategySection[]
  publishedAt?: string | null
  draftLabel?: string // shows a banner in admin preview
}

// Lightweight formatting for section text:
//   blank line = new paragraph, "- " = bullet, "## " = small heading, "> " = pull quote
function Prose({ text }: { text: string }) {
  const blocks = text.replace(/\r/g, '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <div className={styles.prose}>
      {blocks.map((block, i) => {
        const lines = block.split('\n')
        if (lines.every((l) => /^[-*•]\s+/.test(l.trim()))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => <li key={j}>{l.trim().replace(/^[-*•]\s+/, '')}</li>)}
            </ul>
          )
        }
        if (block.startsWith('## ')) {
          const [head, ...rest] = lines
          return (
            <div key={i}>
              <h4>{head.replace(/^##\s+/, '')}</h4>
              {rest.length > 0 && <Prose text={rest.join('\n')} />}
            </div>
          )
        }
        if (block.startsWith('> ')) {
          return <p key={i} className={styles.pull}>{lines.map((l) => l.replace(/^>\s?/, '')).join(' ')}</p>
        }
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <span key={j}>
                {l}
                {j < lines.length - 1 && <br />}
              </span>
            ))}
          </p>
        )
      })}
    </div>
  )
}

const lines = (s: string | undefined) => (s || '').split('\n').map((l) => l.trim().replace(/^[-*•]\s+/, '')).filter(Boolean)
const safeHex = (hex: string) => (/^#?[0-9a-fA-F]{3,8}$/.test(hex.trim()) ? (hex.trim().startsWith('#') ? hex.trim() : `#${hex.trim()}`) : null)
const HIERARCHY_WEIGHTS = [40, 25, 15, 10, 5, 5, 4, 3, 2, 1, 1, 1]

function SectionBody({ s }: { s: StrategySection }) {
  return (
    <>
      {s.kind === 'keywords' && s.keywords && s.keywords.length > 0 && (
        <div className={styles.keywords}>
          {s.keywords.map((k) => <span key={k} className={styles.keyword}>{k}</span>)}
        </div>
      )}

      {s.kind === 'palette' && s.colors && s.colors.some((c) => safeHex(c.hex)) && (
        <>
          <div className={styles.hierarchy} aria-hidden>
            {s.colors.filter((c) => safeHex(c.hex)).map((c, i) => (
              <div key={c.id} style={{ background: safeHex(c.hex)!, flex: HIERARCHY_WEIGHTS[i] || 1 }} />
            ))}
          </div>
          <div className={styles.swatches}>
            {s.colors.filter((c) => safeHex(c.hex)).map((c) => (
              <div key={c.id} className={styles.swatch}>
                <div className={styles.swatchChip} style={{ background: safeHex(c.hex)! }} />
                <div className={styles.swatchBody}>
                  {c.name && <div className={styles.swatchName}>{c.name}</div>}
                  <div className={styles.swatchHex}>{safeHex(c.hex)!.toUpperCase()}</div>
                  {c.role && <span className={styles.swatchRole}>{c.role}</span>}
                  {c.usage && <p className={styles.swatchUsage}>{c.usage}</p>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {s.kind === 'moodboard' && (
        <>
          {s.images && s.images.some((i) => i.url) && (
            <div className={styles.mood}>
              {s.images.filter((i) => i.url).map((img) => (
                <figure key={img.id} className={styles.moodItem}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt={img.caption || 'Mood board image'} loading="lazy" />
                  {img.caption && <figcaption className={styles.moodCaption}>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
          {lines(s.links).length > 0 && (
            <ul className={styles.linkList}>
              {lines(s.links).map((l) => (
                <li key={l}>
                  {/^https?:\/\//.test(l) ? <a href={l} target="_blank" rel="noopener noreferrer">{l}</a> : l}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {s.kind === 'pillars' && s.pillars && s.pillars.some((p) => p.title.trim() || p.description.trim()) && (
        <div className={styles.pillars}>
          {s.pillars.filter((p) => p.title.trim() || p.description.trim()).map((p, i) => (
            <div key={p.id} className={styles.pillar}>
              <div className={styles.pillarNum}>{String(i + 1).padStart(2, '0')}</div>
              {p.title && <div className={styles.pillarTitle}>{p.title}</div>}
              {p.description && <p>{p.description}</p>}
              {p.examples.trim() && (
                <div className={styles.pillarEx}>
                  <strong>Post ideas</strong>
                  {lines(p.examples).map((l) => <div key={l}>{l}</div>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {s.kind === 'roadmap' && s.roadmap && (
        <div className={styles.roadmap}>
          {([['30', s.roadmap.d30], ['60', s.roadmap.d60], ['90', s.roadmap.d90]] as const).map(([d, text]) =>
            lines(text).length > 0 ? (
              <div key={d} className={styles.phase}>
                <div className={styles.phaseHead}><b>{d}</b><span>Days</span></div>
                <ul className={styles.phaseList}>
                  {lines(text).map((l, i) => <li key={i}>{l}</li>)}
                </ul>
              </div>
            ) : null
          )}
        </div>
      )}

      {s.body.trim() && <Prose text={s.body} />}
    </>
  )
}

export default function Blueprint({ clientName, title, sections, publishedAt, draftLabel }: Props) {
  const shown = sections.filter((s) => s.visible && sectionHasContent(s))
  const date = publishedAt
    ? new Date(publishedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className={`${styles.root} ${brandFontVars}`}>
      {draftLabel && <div className={styles.draftBanner}>{draftLabel}</div>}

      <section className={styles.cover}>
        <div className={styles.coverInner}>
          <div className={styles.eyebrow}>{COPY.blueprintEyebrow}</div>
          <div className={styles.titleCard}>
            <h1 className={styles.bigTitle}>
              {COPY.blueprintTitleTop}
              <span className={styles.scriptWord}>{COPY.blueprintTitleScript}</span>
            </h1>
          </div>
          <div className={styles.coverName}>{title?.trim() || clientName}</div>
          <div className={styles.coverMeta}>
            <span>{COPY.blueprintPrepared}</span>
            <span>{date}</span>
          </div>
        </div>
      </section>

      {shown.length > 1 && (
        <nav className={styles.toc} aria-label="Contents">
          <div className={styles.tocInner}>
            {shown.map((s, i) => (
              <a key={s.id} href={`#s-${s.id}`} className={styles.tocItem}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                {s.title}
              </a>
            ))}
          </div>
        </nav>
      )}

      {shown.map((s, i) => (
        <section key={s.id} id={`s-${s.id}`} className={`${styles.slide} ${i % 2 === 1 ? styles.slideAlt : ''}`}>
          <div className={styles.slideInner}>
            <div className={styles.slideHead}>
              <div className={styles.sectionNum}>{String(i + 1).padStart(2, '0')}</div>
              <h2 className={styles.slideTitle}>{s.title}</h2>
            </div>
            <SectionBody s={s} />
          </div>
        </section>
      ))}

      <section className={styles.closing}>
        <h2 className={styles.bigTitle}>{COPY.closingTitle}</h2>
        <div className={styles.closingSig}>{COPY.closingSign}</div>
        <div className={styles.closingContact}>{COPY.contact}</div>
      </section>

      <div className={styles.floatBar}>
        <PrintButton className={`${styles.btn} ${styles.btnTiffany}`} />
      </div>
    </div>
  )
}

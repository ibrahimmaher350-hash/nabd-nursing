/**
 * components/layout/TickerBar.tsx — شريط متحرك رفيع أسفل الهيدر
 * النصوص تُعدَّل من src/data/ticker.ts فقط.
 * الحركة بـCSS فقط (بدون JS): تتوقف عند مرور الماوس، وتُلغى مع prefers-reduced-motion.
 */

import { tickerItems } from '@/data/ticker'

const TICKER_CSS = `
.ticker-bar {
  --ticker-gap: 1.5rem;
  --ticker-speed: 28s;
  position: relative;
  display: flex;
  align-items: center;
  height: 2rem;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  overflow: clip;
  /* LTR عشان المسار يبدأ من الشمال ويخرج من اليمين؛ كل عنصر جواه راجع RTL */
  direction: ltr;
  border-radius: 999px;
  padding-inline: 0.75rem;
  mask-image: linear-gradient(90deg, transparent, #000 1.25rem, #000 calc(100% - 1.25rem), transparent);
  background: linear-gradient(90deg, #060917 0%, #0B122E 55%, #101A42 100%);
  border: 1px solid rgba(245, 158, 11, 0.28);
  box-shadow: 0 4px 14px rgba(6, 9, 23, 0.16);
}

.ticker-track {
  display: flex;
  align-items: center;
  height: 100%;
  width: max-content;
  direction: ltr;
  animation: nabd-ticker-scroll var(--ticker-speed) linear infinite;
  will-change: transform;
}

@keyframes nabd-ticker-scroll {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}

.ticker-group {
  display: flex;
  align-items: center;
  gap: var(--ticker-gap);
  margin: 0;
  padding: 0 var(--ticker-gap) 0 0;
  list-style: none;
}

.ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  direction: rtl;
  white-space: nowrap;
  font-size: 12px;
  line-height: 1.5;
  font-weight: 700;
  color: #FDE68A;
  letter-spacing: 0;
}

.ticker-dot {
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  padding-inline: 0.75rem;
  mask-image: linear-gradient(90deg, transparent, #000 1.25rem, #000 calc(100% - 1.25rem), transparent);
  background: #F59E0B;
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.14);
}

/* الوقوف عند المرور بالماوس على الديسكتوب فقط.
   على اللمس مفيش hover حقيقي، فالشريط بيكمل حركته بعد أي لمس. */
@media (hover: hover) and (pointer: fine) {
  .ticker-bar:hover .ticker-track {
    animation-play-state: paused;
  }
}

@media (min-width: 640px) {
  .ticker-bar {
    --ticker-gap: 2.25rem;
    --ticker-speed: 36s;
    height: 2.25rem;
  }
  .ticker-item {
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none !important;
  }
  .ticker-bar {
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .ticker-bar::-webkit-scrollbar {
    display: none;
  }
  .ticker-group[aria-hidden="true"] {
    display: none;
  }
}
`

export default function TickerBar() {
  const items = tickerItems.filter((item) => item.trim().length > 0)
  if (items.length === 0) return null

  const renderGroup = (key: string, hidden = false) => (
    <ul key={key} className="ticker-group" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <li key={`${index}-${item}`} className="ticker-item">
          <span className="ticker-dot" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="ticker-bar no-print" role="region" aria-label="أهم خدمات نبض">
      <style dangerouslySetInnerHTML={{ __html: TICKER_CSS }} />
      <div className="ticker-track">
        {renderGroup('a')}
        {renderGroup('b', true)}
      </div>
    </div>
  )
}

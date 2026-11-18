/**
 * "Order this package": one bead leaves the package's row and arcs into the order button in the header.
 * Plain DOM + Web Animations, so it survives the page change that follows.
 * People who turn off motion skip it.
 */
export async function dropBead(source: Element | null, findTarget: () => Element | null): Promise<void> {
  if (!source || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('animate' in source)) return

  const from = source.getBoundingClientRect()
  // The header button may appear only after the cart state changes: wait two frames for it.
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  const target = findTarget()
  if (!target) return
  const to = target.getBoundingClientRect()

  const bead = document.createElement('div')
  bead.setAttribute('aria-hidden', 'true')
  Object.assign(bead.style, {
    position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
    zIndex: '3000', pointerEvents: 'none', lineHeight: '0',
  })
  bead.appendChild(source.cloneNode(true))
  document.body.appendChild(bead)

  // A thrown arc: x moves evenly, y follows a parabola that peaks above both points.
  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const lift = Math.max(90, -dy * 0.4 + 60)
  const frames: Keyframe[] = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12
    const x = dx * t
    const y = dy * t - lift * 4 * t * (1 - t)
    return { transform: `translate(${x}px, ${y}px) rotate(${t * 220}deg) scale(${1.6 - 0.9 * t})`, offset: t }
  })
  try {
    await bead.animate(frames, { duration: 820, easing: 'cubic-bezier(.4,.05,.6,1)', fill: 'forwards' }).finished
    void target.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(0.96)' }, { transform: 'scale(1)' }],
      { duration: 380, easing: 'ease-out' },
    )
  } finally {
    bead.remove()
  }
}

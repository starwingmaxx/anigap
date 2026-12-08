import React from 'react'

const paths = {
  radar: 'M3 12a9 9 0 1 1 9 9 9 9 0 0 1-9-9Zm4 0a5 5 0 1 1 5 5m0-5 6.4-6.4M12 12h.01',
  search: 'M20 20l-4-4m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  bookmark: 'M6 4h12v16l-6-4-6 4V4Z',
  right: 'm9 6 6 6-6 6',
  left: 'm14 6-6 6 6 6',
  up: 'M12 19V5m-5 5 5-5 5 5',
  down: 'M12 5v14m-5-5 5 5 5-5',
  flat: 'M5 12h14',
  info: 'M12 11v5m0-8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  external: 'M13 5h6v6m0-6-9 9m7-1v6H5V7h6',
}

export function Icon({ name, filled = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

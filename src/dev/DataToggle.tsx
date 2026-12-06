import { currentDataMode, DATA_MODES } from './dataset';
import type { DataMode } from './dataset';

function choose(mode: DataMode) {
  const url = new URL(window.location.href);
  if (mode === 'demo') {
    url.searchParams.delete('data');
  } else {
    url.searchParams.set('data', mode);
  }
  // A reload keeps the choice in the URL and rebuilds every derived list from the new deck
  window.location.assign(url);
}

// Plain on purpose: this is dev chrome, not part of the design under test
export function DataToggle() {
  const active = currentDataMode();
  return (
    <div
      role="group"
      aria-label="Dev dataset"
      style={{
        position: 'fixed',
        bottom: 4,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        display: 'flex',
        gap: 1,
        padding: 2,
        maxWidth: 'calc(100vw - 8px)',
        borderRadius: 8,
        background: '#d4d4d8',
        font: '11px/1 system-ui, sans-serif',
        boxShadow: '0 1px 3px rgb(0 0 0 / 0.25)',
      }}
    >
      {DATA_MODES.map((m) => (
        <button
          key={m.value}
          type="button"
          aria-pressed={m.value === active}
          onClick={() => choose(m.value)}
          style={{
            all: 'unset',
            cursor: 'pointer',
            padding: '5px 6px',
            whiteSpace: 'nowrap',
            borderRadius: 6,
            color: '#18181b',
            background: m.value === active ? '#fff' : 'transparent',
            fontWeight: m.value === active ? 600 : 400,
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

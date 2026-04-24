// ─────────────────────────────────────────────
//  PADELGEST — Configuración
// ─────────────────────────────────────────────

const SUPABASE_URL  = 'https://jlyyeolmcpxelwhasrux.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpseXllb2xtY3B4ZWx3aGFzcnV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1NzY5NzYsImV4cCI6MjA4OTE1Mjk3Nn0.FVgVVqfW2G0nK0yuSOR0yG7Hlw3-IZAqXJuPIxO78Rw';

const NIVELES_DEFAULT = ['Principiante', 'Intermedio', 'Avanzado'];
const NIVELES_GENERICOS = ['Principiante', 'Intermedio', 'Avanzado'];

// Bottom tab navigation — 4 tabs
const NAV_TABS = [
  { id: 'inicio',    label: 'Inicio',   icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>`, href: 'index.html' },
  { id: 'academia',  label: 'Academia', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`, href: 'academia.html' },
  { id: 'pista',     label: 'Pista',    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 3v14M2 10h20M8 3v3M16 3v3M8 17v4M16 17v4"/></svg>`, href: 'pista.html' },
  { id: 'control',   label: 'Control',  icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`, href: 'control.html' },
];

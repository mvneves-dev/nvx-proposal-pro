import { useRef } from 'react'
import { Download, FilePlus2, FileUp, Printer, RotateCcw, Copy, Trash2 } from 'lucide-react'
import type { ProposalData, ProposalTheme } from '../types/proposal'

interface Props { proposals: ProposalData[]; active: ProposalData; onSelect: (id: string) => void; onNew: () => void; onDuplicate: () => void; onDelete: () => void; onTheme: (theme: ProposalTheme) => void; onExport: () => string; onImport: (json: string) => void; onReset: () => void }
export function TopBar({ proposals, active, onSelect, onNew, onDuplicate, onDelete, onTheme, onExport, onImport, onReset }: Props) {
  const file = useRef<HTMLInputElement>(null)
  const download = () => { const blob = new Blob([onExport()], { type: 'application/json' }); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${active.code}.json`; anchor.click(); URL.revokeObjectURL(url) }
  return <header className="topbar print:hidden">
    <div className="brand"><span className="brand-mark">N</span><strong>NVX <span>Proposal Pro</span></strong></div>
    <div className="draft-actions"><select aria-label="Rascunhos" value={active.id} onChange={(e) => onSelect(e.target.value)}>{proposals.map((p) => <option key={p.id} value={p.id}>{p.code} · {p.client.company || p.client.name || 'Sem cliente'}</option>)}</select><button title="Novo rascunho" onClick={onNew}><FilePlus2 size={15}/> Novo</button><button title="Duplicar" onClick={onDuplicate}><Copy size={14}/></button><button title="Excluir rascunho" onClick={onDelete}><Trash2 size={14}/></button></div>
    <div className="topbar-spacer"/><div className="theme-picker">{(['nvx-gold','minimal-light','executive-dark'] as const).map((theme) => <button key={theme} className={active.theme === theme ? 'selected' : ''} onClick={() => onTheme(theme)}>{theme === 'nvx-gold' ? 'NVX Gold' : theme === 'minimal-light' ? 'Minimal' : 'Executive'}</button>)}</div>
    <input ref={file} hidden type="file" accept="application/json,.json" onChange={(e) => { const selected = e.target.files?.[0]; if (selected) void selected.text().then(onImport); e.target.value = '' }}/><button className="icon-button" title="Importar JSON" onClick={() => file.current?.click()}><FileUp size={15}/></button><button className="icon-button" title="Exportar JSON" onClick={download}><Download size={15}/></button><button className="icon-button" title="Resetar modelo" onClick={onReset}><RotateCcw size={15}/></button><button className="print-button" onClick={() => window.print()}><Printer size={15}/> Exportar PDF</button>
  </header>
}

import { useState } from 'react'
import { FilePlus2, Eye, Pencil } from 'lucide-react'
import { useProposalStore } from './hooks/useProposalStore'
import { ProposalEditor } from './components/ProposalEditor'
import { ProposalPreview } from './components/ProposalPreview'
import { TopBar } from './components/TopBar'
import type { ProposalData, ProposalTheme } from './types/proposal'

function App() {
  const store = useProposalStore()
  const [mobileView, setMobileView] = useState<'edit'|'preview'>('edit')
  const p = store.activeProposal
  const update = (proposal: ProposalData) => store.updateProposal(proposal)
  const create = () => { const fresh = structuredClone(p); fresh.id = crypto.randomUUID(); fresh.code = `NVX-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`; fresh.client = {name:'',company:'',email:'',phone:''}; fresh.signatureDataUrl=null; fresh.signedBy=''; store.saveProposal(fresh) }
  const remove = () => { if (store.proposals.length < 2) { store.resetToDefault(); return } const remaining = store.proposals.filter((item)=>item.id!==p.id); store.selectProposal(remaining[0].id); localStorage.setItem('nvx-proposal-pro-v1', JSON.stringify({activeId:remaining[0].id,proposals:remaining})) ; window.location.reload() }
  const importJson = (json: string) => { try { store.importJSON(json) } catch (error) { window.alert(error instanceof Error ? error.message : 'Não foi possível importar o arquivo.') } }
  return <div className="app-shell"><TopBar proposals={store.proposals} active={p} onSelect={store.selectProposal} onNew={create} onDuplicate={()=>store.duplicateProposal(p.id)} onDelete={remove} onTheme={(theme:ProposalTheme)=>update({...p,theme})} onExport={store.exportJSON} onImport={importJson} onReset={store.resetToDefault}/><div className="mobile-switch print:hidden"><button className={mobileView==='edit'?'active':''} onClick={()=>setMobileView('edit')}><Pencil size={14}/> Editar</button><button className={mobileView==='preview'?'active':''} onClick={()=>setMobileView('preview')}><Eye size={14}/> Visualizar A4</button></div><div className="workspace"><div className={`editor-slot ${mobileView==='edit'?'mobile-active':''}`}><ProposalEditor proposal={p} onChange={update}/></div><div className={`preview-slot ${mobileView==='preview'?'mobile-active':''}`}><ProposalPreview proposal={p}/></div></div><button className="mobile-new print:hidden" title="Novo rascunho" onClick={create}><FilePlus2 size={16}/></button></div>
}
export default App

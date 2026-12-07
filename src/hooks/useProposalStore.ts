import { useCallback, useEffect, useState } from 'react'
import { defaultProposal } from '../data/defaultProposal'
import type { ProposalData, ProposalDrafts } from '../types/proposal'

const STORAGE_KEY = 'nvx-proposal-pro-v1'
const clone = (proposal: ProposalData): ProposalData => structuredClone(proposal)

function readDrafts(): ProposalDrafts {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (typeof parsed === 'object' && parsed !== null && 'proposals' in parsed && Array.isArray(parsed.proposals)) {
        const data = parsed as ProposalDrafts
        if (data.proposals.length > 0 && data.proposals.every((item) => typeof item === 'object' && item !== null && 'id' in item)) {
          return { proposals: data.proposals, activeId: data.proposals.some((item) => item.id === data.activeId) ? data.activeId : data.proposals[0].id }
        }
      }
    }
  } catch { /* Corrupt or unavailable storage falls back to the sample proposal. */ }
  const initial = clone(defaultProposal)
  return { activeId: initial.id, proposals: [initial] }
}

export function useProposalStore() {
  const [drafts, setDrafts] = useState<ProposalDrafts>(readDrafts)
  const activeProposal = drafts.proposals.find((proposal) => proposal.id === drafts.activeId) ?? drafts.proposals[0]

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)) } catch { /* Storage may be full or disabled. */ }
  }, [drafts])

  const updateProposal = useCallback((updated: ProposalData) => {
    setDrafts((state) => ({ ...state, proposals: state.proposals.map((item) => item.id === updated.id ? updated : item) }))
  }, [])
  const selectProposal = useCallback((id: string) => {
    setDrafts((state) => state.proposals.some((item) => item.id === id) ? { ...state, activeId: id } : state)
  }, [])
  const saveProposal = useCallback((proposal: ProposalData) => {
    setDrafts((state) => ({ activeId: proposal.id, proposals: [...state.proposals.filter((item) => item.id !== proposal.id), proposal] }))
  }, [])
  const duplicateProposal = useCallback((id: string) => {
    setDrafts((state) => {
      const source = state.proposals.find((item) => item.id === id)
      if (!source) return state
      const copy = clone(source)
      copy.id = crypto.randomUUID()
      copy.code = `${source.code}-CÓPIA`
      return { activeId: copy.id, proposals: [...state.proposals, copy] }
    })
  }, [])
  const resetToDefault = useCallback(() => {
    const fresh = clone(defaultProposal)
    setDrafts((state) => ({ activeId: fresh.id, proposals: [...state.proposals.filter((item) => item.id !== fresh.id), fresh] }))
  }, [])
  const exportJSON = useCallback(() => JSON.stringify(drafts.proposals, null, 2), [drafts.proposals])
  const importJSON = useCallback((json: string): void => {
    const parsed: unknown = JSON.parse(json)
    const imported = Array.isArray(parsed) ? parsed : [parsed]
    if (!imported.length || !imported.every((item): item is ProposalData => typeof item === 'object' && item !== null && 'id' in item && 'items' in item && Array.isArray(item.items))) {
      throw new Error('JSON inválido: esperado uma proposta ou lista de propostas.')
    }
    setDrafts((state) => {
      const byId = new Map(state.proposals.map((item) => [item.id, item]))
      imported.forEach((item) => byId.set(item.id, item))
      return { activeId: imported[0].id, proposals: [...byId.values()] }
    })
  }, [])

  return { proposals: drafts.proposals, activeProposal, updateProposal, selectProposal, saveProposal, duplicateProposal, exportJSON, importJSON, resetToDefault }
}

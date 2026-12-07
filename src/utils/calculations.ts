import type { PaymentMilestone, ProposalData } from '../types/proposal'

export const subtotal = (proposal: Pick<ProposalData, 'items'>): number =>
  proposal.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)

export const discountAmount = (proposal: Pick<ProposalData, 'items' | 'discountType' | 'discountValue'>): number => {
  const base = subtotal(proposal)
  const amount = proposal.discountType === 'percent' ? base * proposal.discountValue / 100 : proposal.discountValue
  return Math.min(base, Math.max(0, amount))
}

export const taxAmount = (proposal: Pick<ProposalData, 'items' | 'discountType' | 'discountValue' | 'taxPercent'>): number =>
  Math.max(0, subtotal(proposal) - discountAmount(proposal)) * Math.max(0, proposal.taxPercent) / 100

export const grandTotal = (proposal: Pick<ProposalData, 'items' | 'discountType' | 'discountValue' | 'taxPercent'>): number =>
  Math.max(0, subtotal(proposal) - discountAmount(proposal) + taxAmount(proposal))

export const milestoneAmount = (total: number, milestone: Pick<PaymentMilestone, 'percentage'>): number =>
  total * milestone.percentage / 100

export const milestoneAmounts = (total: number, milestones: PaymentMilestone[]): number[] =>
  milestones.map((milestone) => milestoneAmount(total, milestone))

const brlFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatBRL = (amount: number): string => brlFormatter.format(amount)

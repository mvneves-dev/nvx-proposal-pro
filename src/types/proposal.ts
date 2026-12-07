export interface ProposalItem {
  id: string
  title: string
  description: string
  quantity: number
  unitPrice: number
}

export interface PaymentMilestone {
  id: string
  label: string
  percentage: number
  dueTiming: string
}

export type DiscountType = 'percent' | 'fixed'
export type ProposalTheme = 'executive-dark' | 'minimal-light' | 'nvx-gold'

export interface ProposalData {
  id: string
  code: string
  issueDate: string
  validUntil: string
  theme: ProposalTheme
  issuer: { brandName: string; tagline: string; email: string; phone: string; document: string; website: string }
  client: { name: string; company: string; email: string; phone: string }
  project: { title: string; summary: string; timeline: string }
  items: ProposalItem[]
  discountType: DiscountType
  discountValue: number
  taxPercent: number
  milestones: PaymentMilestone[]
  terms: string
  signatureDataUrl: string | null
  signedBy: string
}

export interface ProposalDrafts {
  activeId: string
  proposals: ProposalData[]
}

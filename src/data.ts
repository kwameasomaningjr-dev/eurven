export type PartnerGroup = 'Districts' | 'Zero-Foot Print' | 'Zoomlion'

export type PilotSite = {
  id: string
  group: PartnerGroup
  name: string
  area: string
  detail: string
  featured?: boolean
}

// Only the AbCMA flagship site is named in the source document. Keep the
// remaining entries explicit placeholders until confirmed locations are supplied.
export const pilotSites: PilotSite[] = [
  { id: 'EG-001', group: 'Districts', name: 'AbCMA Recycle Point', area: 'Lartebiokorshie, Accra', detail: 'Ablekuma Central Municipal Assembly', featured: true },
  { id: 'EG-002', group: 'Districts', name: 'District site — details to be confirmed', area: 'Location to be confirmed', detail: 'District network' },
  { id: 'EG-003', group: 'Districts', name: 'District site — details to be confirmed', area: 'Location to be confirmed', detail: 'District network' },
  { id: 'EG-004', group: 'Districts', name: 'District site — details to be confirmed', area: 'Location to be confirmed', detail: 'District network' },
  { id: 'EG-005', group: 'Zero-Foot Print', name: 'Host site — details to be confirmed', area: 'Location to be confirmed', detail: 'Zero-Foot Print Ghana' },
  { id: 'EG-006', group: 'Zero-Foot Print', name: 'Host site — details to be confirmed', area: 'Location to be confirmed', detail: 'Zero-Foot Print Ghana' },
  { id: 'EG-007', group: 'Zero-Foot Print', name: 'Host site — details to be confirmed', area: 'Location to be confirmed', detail: 'Zero-Foot Print Ghana' },
  { id: 'EG-008', group: 'Zoomlion', name: 'Host site — details to be confirmed', area: 'Location to be confirmed', detail: 'Zoomlion' },
  { id: 'EG-009', group: 'Zoomlion', name: 'Host site — details to be confirmed', area: 'Location to be confirmed', detail: 'Zoomlion' },
  { id: 'EG-010', group: 'Zoomlion', name: 'Host site — details to be confirmed', area: 'Location to be confirmed', detail: 'Zoomlion' },
]

export const partners = [
  { name: 'EURVEN', region: 'Italy', role: 'Eco-compactor technology, software configuration, and technical support.', mark: 'EV' },
  { name: 'EURVEN GHANA', region: 'Local coordination', role: 'Installation oversight, partner relations, and community impact monitoring.', mark: 'EG' },
  { name: 'Zero-Foot Print Ghana', region: 'Collection partner', role: 'Collection operations, machine emptying, PET transport, and recycling valorization.', mark: 'ZF' },
  { name: 'Zoomlion', region: 'Hosting partner', role: 'Hosting and local management across three designated network sites.', mark: 'ZL' },
]

export const rollout = [
  { number: '01', title: 'Site selection', text: 'Work with local partners to identify pilot locations.' },
  { number: '02', title: 'Machine preparation', text: 'Prepare and customize Greeny GDO eco-compactors.' },
  { number: '03', title: 'Delivery & deployment', text: 'Coordinate delivery and deployment across Accra and Tema.' },
  { number: '04', title: 'Community launch', text: 'Install, commission, and introduce recycling to each community.' },
]

export const circularFlow = ['Citizen deposit', 'Compaction', 'Emptying', 'PET collection', 'Valorization']

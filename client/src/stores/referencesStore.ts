export interface Reference {
  id: string
  description: string
  imageUrl?: string
  ean?: string
}

const REFERENCES: Record<string, Reference> = {
  'REF-3301': {
    id: 'REF-3301',
    description: 'Tomate triturado 400g',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Tomate',
    ean: '8412345678011',
  },
  'REF-4420': {
    id: 'REF-4420',
    description: 'Conserva atún aceite',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Atún',
    ean: '8412345678028',
  },
  'REF-8842': {
    id: 'REF-8842',
    description: 'Aceite de oliva 1L',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Aceite',
    ean: '8412345678035',
  },
  'REF-9201': {
    id: 'REF-9201',
    description: 'Arroz integral 1kg',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Arroz',
    ean: '8412345678042',
  },
  'REF-5512': {
    id: 'REF-5512',
    description: 'Leche entera 1L',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Leche',
    ean: '8412345678059',
  },
  'REF-7710': {
    id: 'REF-7710',
    description: 'Harina trigo 500g',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Harina',
    ean: '8412345678066',
  },
  'REF-9923': {
    id: 'REF-9923',
    description: 'Azúcar blanco 1kg',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Azúcar',
    ean: '8412345678073',
  },
  'REF-1105': {
    id: 'REF-1105',
    description: 'Aceitunas verdes 200g',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Aceitunas',
    ean: '8412345678080',
  },
  'REF-2201': {
    id: 'REF-2201',
    description: 'Legumbres cocidas 400g',
    imageUrl: 'https://placehold.co/96x96/f5f5f4/78716c?text=Legumbres',
    ean: '8412345678097',
  },
}

export function getReferences(): Record<string, Reference> {
  return { ...REFERENCES }
}

export function getReferenceById(id: string): Reference | undefined {
  return REFERENCES[id]
}

export function mergeReferences(refs: Record<string, Reference>): void {
  Object.assign(REFERENCES, refs)
}

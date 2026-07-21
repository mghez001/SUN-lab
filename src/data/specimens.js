/**
 * Single source of truth for the specimen catalogue.
 *
 * `dimensions` and `standard` are free-form: only fill in what you
 * actually know about a specimen, the detail page skips anything
 * left empty rather than showing placeholder dashes.
 *
 * `model`, `photos` and `step` are paths into /public, so they work
 * exactly like this once a backend exists — only the fetch source
 * changes. Drop the files in public/specimens/<id>/ using those exact
 * names. `step` is the original CAD geometry, offered as a download on
 * the specimen page — optional, the download link just won't show up
 * if the file isn't there yet.
 */
export const SPECIMENS = [
  {
    id: 'dog-bone',
    name: 'Dog Bone',
    geometryType: 'Haltère de traction',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 50.8, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/dog-bone/model.glb',
    step: '/specimens/dog-bone/geometry.step',
    photos: ['/specimens/dog-bone/render-01.png'],
  },
  {
    id: 'bespoke-o1',
    name: 'Bespoke Specimen O1',
    geometryType: 'Éprouvette sur mesure',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 60, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/bespoke-o1/model.glb',
    step: '/specimens/bespoke-o1/geometry.step',
    photos: ['/specimens/bespoke-o1/render-01.png'],
  },
  {
    id: 'bespoke-o5',
    name: 'Bespoke Specimen O5',
    geometryType: 'Éprouvette sur mesure',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 60, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/bespoke-o5/model.glb',
    step: '/specimens/bespoke-o5/geometry.step',
    photos: ['/specimens/bespoke-o5/render-01.png'],
  },
  {
    id: 'bespoke-o14',
    name: 'Bespoke Specimen O14',
    geometryType: 'Éprouvette sur mesure',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 60, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/bespoke-o14/model.glb',
    step: '/specimens/bespoke-o14/geometry.step',
    photos: ['/specimens/bespoke-o14/render-01.png'],
  },
  {
    id: 'bespoke-o15',
    name: 'Bespoke Specimen O15',
    geometryType: 'Éprouvette sur mesure',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 60, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/bespoke-o15/model.glb',
    step: '/specimens/bespoke-o15/geometry.step',
    photos: ['/specimens/bespoke-o15/render-01.png'],
  },
  {
    id: 'bespoke-o18',
    name: 'Bespoke Specimen O18',
    geometryType: 'Éprouvette sur mesure',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 60, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/bespoke-o18/model.glb',
    step: '/specimens/bespoke-o18/geometry.step',
    photos: ['/specimens/bespoke-o18/render-01.png'],
  },
  {
    id: 's-shape',
    name: 'S-shape',
    geometryType: 'Éprouvette en S',
    material: 'AISI 304',
    standard: null,
    status: 'available',
    dimensions: [
      { label: 'Longueur', value: 177.8, unit: 'mm' },
      { label: 'Largeur', value: 60, unit: 'mm' },
      { label: 'Épaisseur', value: 2, unit: 'mm' },
    ],
    model: '/specimens/s-shape/model.glb',
    step: '/specimens/s-shape/geometry.step',
    photos: ['/specimens/s-shape/render-01.png'],
  },
]

export const STATUS_LABELS = {
  available: 'Disponible',
  'in-use': 'En cours d’essai',
  maintenance: 'Indisponible',
}

export function getSpecimen(id) {
  return SPECIMENS.find((s) => s.id === id) ?? null
}
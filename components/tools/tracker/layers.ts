/* Two free public map layers, with the color keys their owners publish (read January 1, 2027). */

/** Bureau of Land Management, Surface Management Agency: who manages which public land. */
export const LAND = {
  url: 'https://gis.blm.gov/arcgis/rest/services/lands/BLM_Natl_SMA_Cached_without_PriUnk/MapServer/tile/{z}/{y}/{x}',
  key: [
    { color: '#ccebc5', label: 'National forest' },
    { color: '#fee679', label: 'BLM' },
    { color: '#cabddc', label: 'National park' },
    { color: '#7fcca7', label: 'Wildlife refuge' },
    { color: '#b3e3ee', label: 'State' },
    { color: '#8fb5be', label: 'Local' },
    { color: '#fdb46c', label: 'Tribal' },
    { color: '#fbb4ce', label: 'Military' },
    { color: '#ffffb3', label: 'Reclamation' },
  ],
}

/** NOAA's MRMS radar and gauge rain totals, drawn by the Iowa Environmental Mesonet (its old host redirects to this one). Color steps in mm, shown in inches. */
export const RAIN = {
  url: 'https://iem.weather.im/cache/tile.py/1.0.0/q2-p72h-900913/{z}/{x}/{y}.png',
  key: [
    { color: '#0030ff', label: 'under 0.2 in' },
    { color: '#00fe96', label: '0.5 in' },
    { color: '#8afe00', label: '1 in' },
    { color: '#fed800', label: '2 in' },
    { color: '#fe5a00', label: '3 in' },
    { color: '#fe0078', label: '5 in or more' },
  ],
}

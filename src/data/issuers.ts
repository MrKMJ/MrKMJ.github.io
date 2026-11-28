import type { IssuerKey } from './profile';

// Glyph paths (24x24 viewBox) from the Simple Icons set, released under CC0.
// The marks themselves remain trademarks of their owners.
export const COURSERA_PATH =
  'M11.374 23.977c-4.183-.21-8.006-2.626-9.959-6.347-2.097-3.858-1.871-8.864.732-12.454C4.748 1.338 9.497-.698 14.281.23c4.583.857 8.351 4.494 9.358 8.911 1.122 4.344-.423 9.173-3.925 12.04-2.289 1.953-5.295 2.956-8.34 2.797zm7.705-8.05a588.737 588.737 0 0 0-3.171-1.887c-.903 1.483-2.885 2.248-4.57 1.665-2.024-.639-3.394-2.987-2.488-5.134.801-2.009 2.79-2.707 4.357-2.464a4.19 4.19 0 0 1 2.623 1.669c1.077-.631 2.128-1.218 3.173-1.855-2.03-3.118-6.151-4.294-9.656-2.754-3.13 1.423-4.89 4.68-4.388 7.919.54 3.598 3.73 6.486 7.716 6.404a7.664 7.664 0 0 0 6.404-3.563z';

const BRITISH_AIRWAYS_PATH =
  'M23.489 13.252c-.25.212-.605.444-1.241.767-1.347.72-2.198.983-2.198.983s-1.617-.234-4.207-1.007c0 0 1.306-.378 1.93-.581a40.11 40.11 0 0 0 1.958-.681c1.055-.396 1.73-.761 2.18-1.088.03-.022.058-.046.085-.068 0 0 .32.036.593.113.294.083.604.245.786.386.191.147.28.308.308.358a.681.681 0 0 1 .071.226s.014.085-.003.177a.579.579 0 0 1-.147.313zM24 12.196a.662.662 0 0 0-.08-.157 1.348 1.348 0 0 0-.197-.23 1.685 1.685 0 0 0-.227-.178c-.354-.232-.81-.362-1.215-.416-.627-.083-1.342-.07-1.411-.07-.23-.005-1.722.007-2.105.015-1.702.034-3.787.039-4.333.038-5.636.027-8.089-.094-10.82-.642C1.289 10.094 0 9.658 0 9.658c2.05-.073 14.004-.568 16.186-.627 1.427-.04 2.44-.048 3.253 0 .413.023.802.058 1.287.14a6.2 6.2 0 0 1 1.064.286c.486.18.893.442 1.096.707 0 0 .06.06.14.17.093.126.197.282.234.34.294.447.434.73.484.828.052.102.1.209.145.315.044.104.063.166.076.21.02.064.03.125.035.17Z';

export type Issuer = {
  name: string;
  bg: string;
  fg: string;
  // Short text shown in the tile when there is no glyph.
  text?: string;
  glyph?: string;
};

// Tile colours approximate each brand; drop official files into
// src/assets/logos/ (see the README there) for exact marks.
export const issuers: Record<IssuerKey, Issuer> = {
  ned: { name: 'NED University of Engineering & Technology', bg: '#1f6f5c', fg: '#ffffff', text: 'NED' },
  imperial: { name: 'Imperial College London', bg: '#003e74', fg: '#ffffff', text: 'ICL' },
  jpmorgan: { name: 'JPMorgan Chase', bg: '#0a4f8f', fg: '#ffffff', text: 'JPM' },
  bcg: { name: 'Boston Consulting Group', bg: '#1f8b4c', fg: '#ffffff', text: 'BCG' },
  datacom: { name: 'Datacom', bg: '#00a3e0', fg: '#ffffff', text: 'DC' },
  hpe: { name: 'Hewlett Packard Enterprise', bg: '#01a982', fg: '#ffffff', text: 'HPE' },
  commbank: { name: 'Commonwealth Bank', bg: '#ffcc00', fg: '#1a1a1a', text: 'CBA' },
  pwc: { name: 'PwC', bg: '#d04a02', fg: '#ffffff', text: 'PwC' },
  britishairways: { name: 'British Airways', bg: '#075aaa', fg: '#ffffff', glyph: BRITISH_AIRWAYS_PATH },
};

export function issuerName(key: IssuerKey): string {
  return issuers[key].name;
}

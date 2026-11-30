export const demoColors = {
  paper: '#F5F2E9',
  panel: '#FFFCF5',
  ink: '#162D27',
  muted: '#4E6058',
  border: '#D7DAD0',
  forest: '#163930',
  mint: '#DDE9D5',
  lightGreen: '#C7DCC9',
  rust: '#9F3828',
  rustHover: '#812B1E',
} as const;

export const sampleRoutes = [
  {
    line: 'U4',
    mode: 'Metro',
    from: 'Karlsplatz',
    to: 'Schönbrunn',
    minutes: 14,
    marker: '#D7E8D0',
  },
  {
    line: 'D',
    mode: 'Tram',
    from: 'Oper, Karlsplatz',
    to: 'Nußdorf',
    minutes: 18,
    marker: '#F4D7C7',
  },
  {
    line: 'S7',
    mode: 'Train',
    from: 'Wien Mitte',
    to: 'Flughafen Wien',
    minutes: 23,
    marker: '#D9E3F6',
  },
] as const;

export type SampleRoute = (typeof sampleRoutes)[number];
export type JourneyPhase = 'ready' | 'riding' | 'arrived';

export interface SampleRide {
  id: number;
  route: SampleRoute;
  when: string;
}

export const initialRides: SampleRide[] = [
  { id: -1, route: sampleRoutes[1], when: 'Yesterday' },
  { id: -2, route: sampleRoutes[2], when: 'Two days ago' },
];

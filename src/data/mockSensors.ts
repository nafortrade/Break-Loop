export type RiskLevel = 'Low' | 'Rising' | 'Possible Loop';

export const sensorSeries = [
  { t: '08:00', hrv: 64, motion: 20, conductance: 38, temp: 33.2, risk: 'Low' as RiskLevel },
  { t: '10:00', hrv: 58, motion: 44, conductance: 52, temp: 33.5, risk: 'Rising' as RiskLevel },
  { t: '12:00', hrv: 52, motion: 61, conductance: 67, temp: 33.9, risk: 'Possible Loop' as RiskLevel },
  { t: '14:00', hrv: 56, motion: 42, conductance: 49, temp: 33.4, risk: 'Rising' as RiskLevel },
  { t: '16:00', hrv: 62, motion: 25, conductance: 40, temp: 33.1, risk: 'Low' as RiskLevel },
];

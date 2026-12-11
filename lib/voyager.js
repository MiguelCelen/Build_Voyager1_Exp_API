export const LICHTSNELHEID = 299792.458;
export const LICHTDAG = LICHTSNELHEID * 86400;
export const T_LICHTDAG = Date.parse('2026-11-18T00:00:00Z');
export const SNELHEID = 17;
export const KM_PER_AE = 149597870.7;

export function afstand(t = Date.now()) {
  return LICHTDAG + SNELHEID * ((t - T_LICHTDAG) / 1000);
}

export function lichttijd(t = Date.now()) {
  return afstand(t) / LICHTSNELHEID;
}

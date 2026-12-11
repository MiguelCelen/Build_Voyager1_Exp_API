import { afstand, lichttijd, SNELHEID, KM_PER_AE } from '../../../lib/voyager.js';

export function show(req, res) {
  const nu = Date.now();

  res.json({
    status: 'success',
    data: {
      afstand_km: Math.round(afstand(nu)),
      afstand_ae: Number((afstand(nu) / KM_PER_AE).toFixed(2)),
      lichttijd_s: Math.round(lichttijd(nu)),
      snelheid_km_s: SNELHEID,
      berekend_op: new Date(nu).toISOString(),
    },
  });
}

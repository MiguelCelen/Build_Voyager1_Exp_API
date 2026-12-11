import Bericht from '../../../models/api/v1/Bericht.js';

export function metStatus(doc, nu = Date.now()) {
  const bericht = doc.toObject();
  const voortgang = Math.min((nu - bericht.verzonden) / (bericht.aankomst - bericht.verzonden), 1);

  return {
    ...bericht,
    status: voortgang >= 1 ? 'aangekomen' : 'onderweg',
    voortgang: Number(voortgang.toFixed(6)),
  };
}

export async function list(req, res) {
  const berichten = await Bericht.find().sort({ verzonden: -1 });
  const nu = Date.now();

  res.json({
    status: 'success',
    data: { berichten: berichten.map((bericht) => metStatus(bericht, nu)) },
  });
}

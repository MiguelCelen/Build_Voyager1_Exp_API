import Bericht from '../../../models/api/v1/Bericht.js';
import { afstand, lichttijd } from '../../../lib/voyager.js';

function foutmelding(error) {
  return error.errors ? Object.values(error.errors)[0].message : error.message;
}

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

export async function create(req, res) {
  try {
    const { naam, tekst, breedte, lengte } = req.body ?? {};
    const nu = Date.now();
    const reistijd = lichttijd(nu);
    const laatste = await Bericht.findOne().sort({ groef: -1 });

    const bericht = await Bericht.create({
      naam,
      tekst,
      breedte,
      lengte,
      verzonden: nu,
      afstand_km: Math.round(afstand(nu)),
      reistijd_s: Math.round(reistijd),
      aankomst: Math.round(nu + reistijd * 1000),
      antwoord_ten_vroegste: Math.round(nu + 2 * reistijd * 1000),
      groef: (laatste?.groef ?? 0) + 1,
    });

    res.status(201).json({ status: 'success', data: metStatus(bericht, nu) });
  } catch (error) {
    res.status(400).json({ status: 'error', message: foutmelding(error) });
  }
}

export async function update(req, res) {
  try {
    const body = req.body ?? {};
    const wijziging = {};
    if (body.naam !== undefined) wijziging.naam = body.naam;
    if (body.tekst !== undefined) wijziging.tekst = body.tekst;

    const bericht = await Bericht.findByIdAndUpdate(req.params.id, wijziging, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!bericht) {
      return res.status(404).json({ status: 'error', message: 'Bericht niet gevonden' });
    }

    res.json({ status: 'success', data: metStatus(bericht) });
  } catch (error) {
    res.status(400).json({ status: 'error', message: foutmelding(error) });
  }
}

export async function remove(req, res) {
  try {
    const bericht = await Bericht.findByIdAndDelete(req.params.id);

    if (!bericht) {
      return res.status(404).json({ status: 'error', message: 'Bericht niet gevonden' });
    }

    res.json({ status: 'success', data: null });
  } catch (error) {
    res.status(400).json({ status: 'error', message: foutmelding(error) });
  }
}

import Onderdeel from '../../../models/api/v1/Onderdeel.js';

export async function list(req, res) {
  const onderdelen = await Onderdeel.find();

  res.json({
    status: 'success',
    data: { onderdelen },
  });
}

import mongoose from 'mongoose';

const berichtSchema = new mongoose.Schema(
  {
    naam: {
      type: String,
      required: [true, 'Naam en bericht zijn verplicht'],
      trim: true,
      maxlength: [30, 'Je naam mag maximaal 30 tekens zijn'],
    },
    tekst: {
      type: String,
      required: [true, 'Naam en bericht zijn verplicht'],
      trim: true,
      maxlength: [140, 'Je bericht mag maximaal 140 tekens zijn'],
    },
    verzonden: Number,
    afstand_km: Number,
    reistijd_s: Number,
    aankomst: Number,
    antwoord_ten_vroegste: Number,
    groef: Number,
    breedte: {
      type: Number,
      min: [-90, 'De breedtegraad moet tussen -90 en 90 liggen'],
      max: [90, 'De breedtegraad moet tussen -90 en 90 liggen'],
    },
    lengte: {
      type: Number,
      min: [-180, 'De lengtegraad moet tussen -180 en 180 liggen'],
      max: [180, 'De lengtegraad moet tussen -180 en 180 liggen'],
    },
  },
  { collection: 'berichten' }
);

export default mongoose.model('Bericht', berichtSchema);

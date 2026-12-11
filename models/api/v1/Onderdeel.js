import mongoose from 'mongoose';

const onderdeelSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: String,
    eyebrow: String,
    titel: String,
    tekst: String,
    effect: String,
    datum: String,
    focus: String,
    kop: String,
    ae: Number,
    feit: mongoose.Schema.Types.Mixed,
    camera: mongoose.Schema.Types.Mixed,
    label: mongoose.Schema.Types.Mixed,
  },
  { collection: 'onderdelen', id: false }
);

export default mongoose.model('Onderdeel', onderdeelSchema);

import mongoose from "mongoose";

const diaSchema = new mongoose.Schema(
  {
    numero: {
      type: Number,
      required: true,
      unique: true,
    },
    fechaDesbloqueo: {
      type: Date,
      required: true,
    },
    tituloCancion: {
      type: String,
      required: true,
    },
    artista: {
      type: String,
      required: true,
    },
    spotifyId: {
      type: String,
      required: true,
    },
    dedicatoria: {
      type: String,
      default: "",
    },
    esDiaD: {
      type: Boolean,
      default: false,
    },
    mensajeDiaD: {
      type: String,
      default: null,
    },
    fotos: {
      type: [String],
      default: [],
    },
    requiereClave: {
      type: Boolean,
      default: false,
    },
    clave: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Dia", diaSchema);

// backend/src/server.js
import Fastify from "fastify";
import cors from "@fastify/cors";
import dotenv from "dotenv";
import { conectarDB } from "./config/db.js";
import Dia from "./domain/Dia.js";

dotenv.config();

const app = Fastify({ logger: true });

// Registrar CORS
await app.register(cors, {
  origin: true,
});

// Conectar a MongoDB
await conectarDB();

// Ruta de prueba
app.get("/", async (req, reply) => {
  return {
    mensaje: "🎵 Canciones para Ti - API funcionando",
    fecha: new Date().toISOString(),
  };
});

// Endpoint para obtener días desbloqueados
app.get("/dias/desbloqueados", async (req, reply) => {
  try {
    const hoy = new Date();

    const dias = await Dia.find({
      fechaDesbloqueo: { $lte: hoy },
    }).sort({ numero: 1 });

    return {
      exito: true,
      cantidad: dias.length,
      dias: dias,
    };
  } catch (error) {
    console.error("Error al obtener días:", error);
    reply.code(500);
    return {
      exito: false,
      mensaje: "Error al obtener los días",
    };
  }
});

// Endpoint para obtener TODOS los días (desbloqueados y bloqueados)
app.get("/dias/todos", async (req, reply) => {
  try {
    const hoy = new Date();

    const dias = await Dia.find().sort({ numero: 1 });

    const diasConEstado = dias.map((dia) => ({
      ...dia.toObject(),
      desbloqueado: new Date(dia.fechaDesbloqueo) <= hoy,
    }));

    const proximoDia = dias.find((dia) => new Date(dia.fechaDesbloqueo) > hoy);
    const tiempoParaProximo = proximoDia
      ? new Date(proximoDia.fechaDesbloqueo) - hoy
      : null;

    return {
      exito: true,
      cantidad: dias.length,
      dias: diasConEstado,
      proximoDesbloqueo: tiempoParaProximo,
    };
  } catch (error) {
    console.error("Error al obtener todos los días:", error);
    reply.code(500);
    return {
      exito: false,
      mensaje: "Error al obtener los días",
    };
  }
});

// Endpoint para obtener un día específico por número
app.get("/dias/:numero", async (req, reply) => {
  try {
    const numero = parseInt(req.params.numero);
    const hoy = new Date();

    const dia = await Dia.findOne({ numero });

    if (!dia) {
      reply.code(404);
      return { exito: false, mensaje: "Día no encontrado" };
    }

    const desbloqueado = new Date(dia.fechaDesbloqueo) <= hoy;

    return {
      exito: true,
      dia: {
        _id: dia._id,
        numero: dia.numero,
        fechaDesbloqueo: dia.fechaDesbloqueo,
        tituloCancion: dia.tituloCancion,
        artista: dia.artista,
        spotifyId: dia.spotifyId,
        dedicatoria: dia.dedicatoria,
        esDiaD: dia.esDiaD,
        mensajeDiaD: dia.mensajeDiaD,
        fotos: dia.fotos,
        requiereClave: dia.requiereClave, // ✅ AGREGADO
        desbloqueado,
      },
    };
  } catch (error) {
    console.error("Error al obtener día:", error);
    reply.code(500);
    return { exito: false, mensaje: "Error al obtener el día" };
  }
});

// Endpoint para verificar la clave del Día D
app.post("/dias/:numero/verificar-clave", async (req, reply) => {
  try {
    const numero = parseInt(req.params.numero);
    const { clave } = req.body;

    const dia = await Dia.findOne({ numero });

    if (!dia) {
      reply.code(404);
      return { exito: false, mensaje: "Día no encontrado" };
    }

    if (!dia.requiereClave) {
      return { exito: true, mensaje: "Este día no requiere clave" };
    }

    const claveCorrecta = dia.clave.toLowerCase().trim();
    const claveIngresada = clave.toLowerCase().trim();

    if (claveCorrecta === claveIngresada) {
      return {
        exito: true,
        mensaje: "Clave correcta",
        dia: {
          _id: dia._id,
          numero: dia.numero,
          tituloCancion: dia.tituloCancion,
          artista: dia.artista,
          spotifyId: dia.spotifyId,
          mensajeDiaD: dia.mensajeDiaD,
          fotos: dia.fotos,
          esDiaD: dia.esDiaD, // ✅ AGREGADO
          requiereClave: dia.requiereClave, // ✅ AGREGADO
          claveVerificada: true, // ✅ AGREGADO
        },
      };
    } else {
      return { exito: false, mensaje: "Clave incorrecta. Intenta de nuevo." };
    }
  } catch (error) {
    console.error("Error al verificar clave:", error);
    reply.code(500);
    return { exito: false, mensaje: "Error al verificar la clave" };
  }
});

// Iniciar servidor
const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    await app.listen({ port, host: "0.0.0.0" });
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();

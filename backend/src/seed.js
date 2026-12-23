import mongoose from "mongoose";
import dotenv from "dotenv";
import Dia from "./domain/Dia.js";

dotenv.config();

const canciones = [
  {
    numero: 1,
    fechaDesbloqueo: new Date("2026-12-25T00:00:00Z"), // 24 dic 6pm hora Guatemala
    tituloCancion: "No voy a jugar",
    artista: "Eslabon Armado",
    spotifyId: "027Ux04z3yNfLRQC6J1Cwf",
    dedicatoria:
      "Con esta cancion empezamos este regalito de navidad si bien no es mucho es algo muy muy especial y eso lo veras. No voy a jugar se llama esta cancion y pues te la dedico porque como te lo he dicho varias veces yo en verdad te quiero, te adoro y pues por eso mismo lo que menos haré es jugar con tus sentimientos, como dice la cancion, me gusta todo de ti, tus ojos, tu sonrisa me matan a mi, eres perfectisima para mi, yo te quiero dar las playa para que siempre que quieras vayas y disfrutes del mar rico y de las piscinas que hayan, la luna pra que veas lo grande que es mi amor por ti, lo que tu quieras te voy a dar solo pidelo y hago lo que sea por verte feliz amor. Te quiero mucho y asi empieza este regalito hermoso.",
  },
  {
    numero: 2,
    fechaDesbloqueo: new Date("2026-12-25T18:00:00Z"), // 25 dic 12pm
    tituloCancion: "Chica Ideal",
    artista: "Chino y Nacho",
    spotifyId: "4Srvy4oRCMF9YhkEPfZMXi",
    dedicatoria:
      "Obvio no pueden faltar una cancion que cantaron Chino y Nacho, nuestro hijitos, de verdad que fue algo muy dificil elegir una de las tantas canciones hermosas que tienen, bueno todas en general fue muy dificil escoger entre todas y te prometo que este regalito tendrá parte 2, no mucho que decir esta cancion dice mucho de lo que te digo y diria todo el tiempo, de que de ti me siento enamorado, tu enamorada, yo estoy ilusionado, tu ilusionada y de verdad que es lo mejor eso en verdad, es algo tan lindo lo que siento que de verdad cualquier piedrita en el camino yo la quito la supero para seguir en mi camino junto contigo, eres alguien tan perfecta que no me perdonaria si te pierdo una vez mas y en verdad no hare nada para eso, solo quiero todos los dias ganar tu corazon cada vez mas y mas, TU ERES MI CHICA IDEAL.",
  },
  {
    numero: 3,
    fechaDesbloqueo: new Date("2026-12-26T18:00:00Z"), // 26 dic 12pm
    tituloCancion: "El color de tus ojos",
    artista: "Banda MS",
    spotifyId: "1l77YWrGUp3qX3NS1rz7lq",
    dedicatoria:
      "Muchas pero muchas canciones de la banda ms que no sabia cual elegir la verdad pero esta se llevo mi atencion como tus ojos, tienes unos ojos tan hermosos que de verdad yo los veria a cada rato, cuando hablamos y estamos frente a frente, cuando te miro a esos ojos hermosos pienso que de verdad tienen algo que me atrapan, me inspiran, me atraen y luego pienso que simplemente son hermosos que no hay nada comparado a eso como lo que yo siento por ti, es algo que en verdad no se puede comparar para nada con nada porque es algo tan inmenso que ni yo lo puedo explicar al 100%, simplemente me encantas, cuando se que te veré me siento tan emocionado que cuando estoy contigo ni me creo de como estoy con alguien tan perfecta y cuando nos despedimos solo quiero verte otra vez. SOLO SÉ QUE DE TI ME ENAMORÉ ",
  },
  {
    numero: 4,
    fechaDesbloqueo: new Date("2026-12-27T18:00:00Z"), // 27 dic 12pm
    tituloCancion: "Es por ti",
    artista: "Juanes",
    spotifyId: "3b1IQflSLrgzYQPGFzI9cl",
    dedicatoria:
      "Una cancion que no podria faltar asi como muchas pero habra otra version mas larga, cancion tan hermosa como, una cancion que explica lo que tu eres en mi vida de lo que ocasionas en mi vida, que por ti late mi corazon, que por ti brillan mis ojos, por ti creo profundamente en el amor, que gracias a ti se calma mi dolor, es gracias a ti que este año fue bueno, gracias a ti este año no fue el peor de todos porque conocí la felicidad, porque conocí el amor, conocí la luz en la oscuridad, porque te conocí amor mio, si estoy con fuerzas, con ganas de seguir, si tendré un final de año feliz, ES POR TI. ",
  },
  {
    numero: 5,
    fechaDesbloqueo: new Date("2026-12-28T18:00:00Z"), // 28 dic 12pm
    tituloCancion: "Can't Wait",
    artista: "Doja Cat",
    spotifyId: "5ZyQqAgrPr0cVm0VfM69Np",
    dedicatoria:
      "Amor, otro dia mas de este regalito, te seré sincero que era doja cat o rihanna y me decidi por doja cat amor aunque se que me dijiste que te gustaba mas rihanna pero esta cancion me encantó por lo que dice, que no puedo esperar por estar a tu lado que lo que mas quiero es estar contigo, es estar apoyandote en todo, quiero estar ahi cuando las cosas se pongan dificiles y cuando esten excelentes, siempre a la par tuya y pues se que dicen muchas cosas mas que en cierto modo tambien quiero para ti, para nosotros, quiero estar contigo siempre suena algo ambicioso pero no tengo miedo de decirlo y si no se puede siempre al menos hasta que tengamos 100. I CAN´T WAIT TO GET NEXT TO YOU",
  },
  {
    numero: 6,
    fechaDesbloqueo: new Date("2026-12-29T18:00:00Z"), // 29 dic 12pm
    tituloCancion: "Estratosferico",
    artista: "Jasiel Nuñez, Paloma Mami",
    spotifyId: "7i2CjzSK2cHAQkkWNoQz2O",
    dedicatoria:
      "Un dia mas, una cancion mas y en esta lista no podria faltar para nada una cancion de paloma mami, se que tal vez no cuente como de ella pero ella canta en esta cancion y ademas me enfoco mas que todo en su verso, porque? pues porque simplemente lo que tu me hiciste a mi fue puff estratosferico, y porque dice lo que sonmos tu y yo, que somos fuego y agua, somos playa y mar, tu luna yo el sol, cuanto tu me miras me descontrolo, lo unico que quiero es demostrarte lo tanto que te quiero y tu eres la que me controla completamente, eres la princesa de papá pero para mi tu eres mi reina, la mera mera, la sin igual, la dueña de todo mi ser ya, TE ADORO NENA",
  },
  {
    numero: 7,
    fechaDesbloqueo: new Date("2026-12-30T18:00:00Z"), // 30 dic 12pm
    tituloCancion: "Quiéreme mientras se pueda",
    artista: "Manuel Turizo",
    spotifyId: "1WH3iquIQXnSPwUzlROT8R",
    dedicatoria:
      "Amor todo lo que pasa en la vida es una motaña rusa, y lo he experimentado bastante y no se sabe cuando vamos a bajarnos de esta montaña rusa llamada vida pero el tiempo que este en ella quiero que tu seas mi compañera, hay una frase que dicen muchos, ´Lo dificil fue encontrarnos dentro de billones de personas o trillones no estoy seguro, ahora hagamos lo facil que es permanecer juntos´ sé que talvez sueno exagerado pero asi soy y tu lo sabes, igual para mi no es exagerado es lo que quiero verdaderamente, quiero viajar contigo, quiero aprender contigo, quiero experimentar cosas contigo, quiero que todos mis primeras vez y ultimas vez si se puede sean contigo, el tiempo que este en esta montaña rusa quiero estar contigo, no sé cuanto tiempo estaré pero el dia que me vaya no quiero arrepentirme de nada y menos de no estar contigo asi que te lo digo sinceramente, QUERRAMONOS MIENTRAS SE PUEDA",
  },
  {
    numero: 8,
    fechaDesbloqueo: new Date("2026-12-31T18:00:00Z"), // 31 dic 12pm
    tituloCancion: "Risk it All",
    artista: "Bruno Mars",
    spotifyId: "5y2ijHECwFYWqcAHKTZgzD",
    dedicatoria:
      "Hola mor, un dia mas de este regalito, esta cancion tan hermosa no podria faltar para nada, la puse por que esta cancion dice lo que yo haria por estar contigo, que haria cualquier cosas porque tu estes feliz, escalaria cualquier montaña si asi lo deseas, aprenderia a volar para bajarte la luna si tu asi lo quisieras, arriesgaria todo por ti, por tu amor, haria todo por tal de que me quieras como yo a ti, haria lo que me pidas para que no te vayas de mi lado, como dice la cancion haria lo que fuera por probarte que perteneces a mis brazos, si algun dia tienes duda de cuanto te quiero, cuanto te adoro recuerda que yo ARRIESGARIA TODO POR TI. Feliz año nuevo mi vida hermosa, que este nuevo año que viene sea de puras alegrias y que vivamos muchos momentos hermosos como tu.",
  },
  {
    numero: 9,
    fechaDesbloqueo: new Date("2027-01-01T18:00:00Z"), // 1 ene 12pm
    tituloCancion: "Te regalo",
    artista: "Rels B, J Abecia",
    spotifyId: "2318Aoqig6HS9YkHGlAm8T",
    dedicatoria:
      "Primer día de este añito que inicia de lo mejor porque te tengo a ti, porque tengo tu cariño y nada mejor que empezar con esta hermosa cancion que todo lo que dice es ufff todo lo que yo te diria cuando te veo a los ojos, adoro estar contigo mi niña y no tengo miedo de decirtelo ni de decirlo al mundo porque lo que yo siento por ti es algo tan hermoso y estoy mas que seguro que esto es 100% real g for life, tu amor llegaste a mi vida a mejorarme como persona en todo sentido, por ti quiero mejorar cada dia mas y en verdad no sabes cuanto te agradezco que llegaste a mi vida cuando mas lo necesitaba, quiero creer y creo que Diosito te mando a mi para que pudiera ver mejor la vida y no estar solo viendo lo malo que me pasaba, no sabes lo qe te agradezco y espero que ya no te vayas de mi vida, ya te necesito como el aire que respiro y eso te lo demostrare cada dia, NO TENGO MIEDO DE DECIRLE AL MUNDO QUE TE QUIERO.",
  },
  {
    numero: 10,
    fechaDesbloqueo: new Date("2027-01-02T18:00:00Z"), // 2 ene 12pm
    tituloCancion: "Media Luna",
    artista: "Mora",
    spotifyId: "7h3mCPlHYCPuSG93s7M3Xt",
    dedicatoria:
      "Cancion toda hermosa que dice mucho de lo que siento que quiero que sepas, tu eres mi media luna, mi tesoro, mi fortuna, que no quiero perder para nada, yo soy tu estrella y sin amor mio no soy nada, sin mi media luna que es mi luz yo no puedo brillar como estrella y quiero que entiendas eso, esto es tan inmenso que a veces no me lo creo y te lo digo enserio, me duele cuando estamos mal o peleados porque es como que la luz se opaca, se va apagando y es horrible eso, yo contigo solo quiero estar feliz y enamorados, claramente no siempre va a hacer asi pero si la mayoria de veces, asi como tu eres mi media luna yo quiero ser tu estrellita, tu luz que siempre esta ahi para ti aun asi se nuble la luz, se vaya apagando, no aparezca la luz, yo estare para ti siempre ahi, pegadito a ti, viendote brillar, viedo lo hermosa que sos, estaré siempre que me necesites mi media luna.",
  },
  {
    numero: 11,
    fechaDesbloqueo: new Date("2027-01-03T18:00:00Z"), // 3 ene 12pm
    tituloCancion: "Look After You",
    artista: "The Fray",
    spotifyId: "5l6hpyTGBK0LAAxgPnqTQL",
    dedicatoria:
      "Amorcito corazon, penultimo dia ya, para terminar este regalito, espero te haya gustado mucho y hayas disfrutado, sentido a profundidad cada cancion amor porque todas en verdad me haen pensar en ti, me hacen querer dedicartelas y felizmente lo hice con algunas y digo esto porque hay muchas mas que dedicar para ti mi amor bello y pues si te spy sincero pienso que hoy no hay mucho que decir de esta cancion, solo mira la letra, sientela, profundiza con ella y te daras cuenta que dice todo, espero que mañana nos veamos te quiero y solo te digo que BE MY LOVE",
  },
  {
    numero: 12,
    fechaDesbloqueo: new Date("2027-01-04T18:00:00Z"), // 4 ene 12pm - DÍA D
    tituloCancion: "Contigo Aprendí",
    artista: "Guitarras de Luna",
    spotifyId: "47NvUPEO2wIsUrAt1dNRfq",
    dedicatoria: "",
    esDiaD: true,
    mensajeDiaD: `

Hola mi amor,

Si estás leyendo esto, significa que llegamos al final de este pequeño viaje de canciones.
Pero en realidad, esto no es un final es el comienzo de algo mucho más grande

Cada canción que te dediqué estos días representa un momento, un sentimiento,
una razón por la que pienso en ti cuando menos me lo espero.

Desde que nos vimos para mi fue bonito, y en verdad te digo que empece a creer que sentia algo por ti fue cuando estaba tan pero tan nervioso por verte por primera vez
y despues cada salida contigo, cada dia que hablamos en llamada me gustabas mas y mas, desgraciadamente cometi un error, un error horrible y te hice daño y en verdad lo lamento
por que hice que pasara ese momento pero entedí que queria tener algo contigo, que queria seguir contigo cuando me di cuenta que no solo te hice daño si no tambien me hice daño al hacer eso y al alejarte
me perdi cuando te perdi porque tu fuiste mi luz en todo este año y en los dias no estabas tu mi media luna, entendi que tenia que cambiar todo de mi, tenia que mejorar y ser mucho mejor para poderte recuperar
no te miento no sabia como demostrarte, no sabia como hacerte entender que en verdad te queria, pasamos momentos tan lindos y creeme que en todos los momentos cuando te veia a los ojos pensaba que no me queria ir a ningun otro lado
que me queria quedar contigo, queria ser parte de tu vida, tener el amor de tu corazon, entendi que estaba enamorado de ti, no me imaginaba nada que no fuera contigo a la par y fue tan hermoso darme cuenta de eso y a la vez tenia miedo,
miedo de perderte, miedo a no poder lograr que tu sintieras lo mismo pero me arriesgue porque que sentido tenia perderte por el miedo a no lograr tener tu corazon si con solo no intentarlo ya me estaba perdiendo yo
y cuando me dijiste en llamada que tu tambien sentias estar enamorada asi con miedo o no estando segura lo dijiste a mi hasta se me salieron unas lagrimas de felicidad de lo tan bonito que se sentia aunque sabia que no estabas segura.
Amor ahora estamos tan felices, tan enamorados que siento que no me hace falta nada mas en vida que tu, hay dias malos donde estamos peleados que no hablamos bien pero las ganas de estar contigo son muchas mas grandes que cualquier otra cosa
asi que Natalia no te miento tengo muchos nervios y miedo de haberme adelantado pero siento que es el momento y ya necesito y quiero preguntarte.
Natalia Rocio Romero Chutan haz click.
    `,
    fotos: [],
    requiereClave: true,
    clave: "papita te amo", // ← CAMBIA ESTA POR LA CLAVE QUE TÚ ELIJAS
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB conectado");

    await Dia.deleteMany({});
    console.log("🗑️ Datos anteriores eliminados");

    await Dia.insertMany(canciones);
    console.log("✅ 12 días insertados correctamente");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

seed();

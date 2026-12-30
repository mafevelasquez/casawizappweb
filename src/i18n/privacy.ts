/**
 * The privacy policy. Every statement describes what the app's code and hosting
 * do; when they change (new data, a new company, a new retention period), change
 * both languages here and PRIVACY.updated in src/config.ts.
 */
import { PRIVACY, type Locale } from '../config';

/** A string is a paragraph; a list holds [bold start, rest] pairs. */
type Block = string | [string, string][];
interface Policy {
  title: string;
  description: string;
  updated: string;
  summaryTitle: string;
  summary: string[];
  sections: { title: string; body: Block[] }[];
  contactTitle: string;
  contact: string;
}

const operator = PRIVACY.operator || '[name of the person or company responsible]';

export const privacy: Record<Locale, Policy> = {
  en: {
    title: 'Privacy policy',
    description: 'What Casawiz stores about you and your household, who can see it, and how to have it deleted.',
    updated: 'Last updated:',
    summaryTitle: 'The short version',
    summary: [
      'We store what you type into Casawiz so your household can share it.',
      'We don’t sell your information, show ads or use advertising trackers.',
      'People in your household see what you add. Other households don’t.',
      'An AI assistant gets your information only if you connect it or use an AI feature.',
      'You can ask us for a copy of your information, or to delete your account.',
    ],
    sections: [
      {
        title: 'Who is responsible',
        body: [
          `${operator} runs Casawiz and is responsible for your information. This policy covers the Casawiz app and this website.`,
        ],
      },
      {
        title: 'What we collect',
        body: [
          [
            ['Your Google account basics.', 'When you sign in, Google gives us your name, email address, profile picture and an account identifier. We never receive your password, and we don’t ask for access to your Gmail, contacts, calendar or files.'],
            ['That you are an adult.', 'When you create an account, we ask you to confirm that you are 18 or older, and we save the date and time you did. We don’t ask for your age or birth date. If you say you’re under 18, no account is created.'],
            ['What you and your household add.', 'Tasks, projects, notes, recipes, shopping lists, and budget entries such as amounts, dates, categories and how you paid. We never ask for bank or card numbers, so please don’t type them in notes.'],
            ['Household activity.', 'Who joined, left, invited someone, changed a role or deleted something, and when. Household owners can see this list.'],
            ['Use of the app.', 'When you last signed in, and daily counts of how much you use each section. We also record events such as “a task was completed”, linked to a household number and never to what you wrote.'],
            ['Technical records.', 'Our servers record your IP address, the page or function requested, and the time, to keep the service safe and fix problems.'],
          ],
          'This website has no forms, cookies or visitor statistics of its own.',
        ],
      },
      {
        title: 'What we use it for',
        body: [
          'We use your information to sign you in, show your household its shared information, provide the features you choose, protect the service, fix problems and understand which sections are useful. We don’t use it for advertising, and we don’t use it to train AI models.',
        ],
      },
      {
        title: 'Who can see it',
        body: [
          [
            ['Your household.', 'Its members see your name, email address and what you add, including the budget. Only accept invites from, and send them to, people you trust.'],
            ['The people who run Casawiz.', 'Our admin page shows your name, email, when you joined and last signed in, your households’ names, your AI settings and connected assistants, and whether you used each section in the last 30 days. It doesn’t show your tasks, recipes, lists or budget. Whoever maintains the database could technically reach that content, and does so only when needed to fix a problem, protect the service or meet a legal duty.'],
            ['Companies that make Casawiz work.', 'Railway hosts the app and its database. Cloudflare carries the traffic between you and the app. Google handles sign-in. GitHub hosts this website and may record visitors’ IP addresses for security.'],
            ['Authorities.', 'If the law requires it, or to protect someone’s rights or safety.'],
          ],
          'We don’t sell your information or share it for advertising. If Casawiz ever passes to another person or company, we will tell you before your information does.',
        ],
      },
      {
        title: 'AI assistants and AI features',
        body: [
          'These are optional, and Casawiz works without them.',
          [
            ['Assistants you connect, such as Claude, ChatGPT or Gemini.', 'A household owner must allow them first. The assistant can then read what you permit: tasks, projects, recipes and shopping, the names of household members, and the budget only if you include it. This can include things other members added. What it reads goes to the company behind it, under that company’s own privacy policy. You can disconnect it at any time.'],
            ['AI features inside the app, where available.', 'They run only when you press their button, and the screen says which AI service receives the information. Task suggestions send the project’s name and description. The budget analysis sends this month’s and last month’s totals with category names and limits, without notes, people’s names or single transactions.'],
          ],
        ],
      },
      {
        title: 'Cookies and your browser',
        body: [
          'The app uses one cookie to keep you signed in, for up to 14 days. Connecting an assistant uses short-lived cookies to complete that step. Your browser also remembers your language, colors, text size and whether you hid a help card. Google may set its own cookies when its sign-in button loads. None of ours are for advertising.',
        ],
      },
      {
        title: 'How long we keep it',
        body: [
          [
            ['Your account and household.', 'For as long as you keep them.'],
            ['Deleted shopping items, budget entries and categories.', 'Erased from the database within about a day.'],
            ['Deleted tasks, projects and recipes.', 'They disappear from the app at once, but a hidden copy stays in the database until the household is deleted. You can ask us to erase it sooner.'],
            ['Daily usage counts.', 'About 90 days.'],
            ['A deleted household.', 'Its tasks, projects, budget, recipes and lists are erased. A record that it existed, with its name and activity list, stays.'],
          ],
          'Technical records are kept for a limited time, set by our hosting services. If backup copies exist, deleted information can stay in them until they are replaced.',
        ],
      },
      {
        title: 'Deleting your account',
        body: [
          `Write to ${PRIVACY.email} from the email address you sign in with. We erase your name, email address, picture, adult confirmation and usage counts, sign you out, disconnect your assistants and remove you from your households. If you were a household’s only member, we delete the household too.`,
          'What you added to a household with other members stays there for them, without your name. If you are the only owner of a household with other members, someone else must become an owner first.',
        ],
      },
      {
        title: 'Your rights',
        body: [
          'You can ask us to show you the information we hold about you, give you a copy, correct it or delete it. You can also withdraw your permission or object to how we use it. Household owners can download the budget as an Excel file from the app.',
          'These rights come from laws that depend on where you live, including those of many Latin American countries, such as Colombia and Mexico, and of some US states, such as California. We offer them to everyone. We will answer within the time your law sets, may need to confirm it’s really you, and will never treat you worse for asking.',
          'If you are not happy with our answer, you can complain to your country’s data protection authority or, in the United States, your state’s attorney general.',
        ],
      },
      {
        title: 'Where your information is',
        body: [
          'The companies we use are based in the United States and may handle information there and in other countries, whose laws may differ from yours. By using Casawiz, you agree to your information being handled there.',
        ],
      },
      {
        title: 'How we protect it',
        body: [
          'Connections to Casawiz are encrypted, sign-in codes are stored in a form that can’t be read back, and each household’s information is kept apart from the others. No system is perfectly safe. If a security problem affects your information, we will tell you as the law requires.',
        ],
      },
      {
        title: 'Children',
        body: [
          'Casawiz accounts are for people aged 18 or over, and we ask each new person to confirm it. Adults may mention children in tasks or notes, so please add only what your household needs. If you think a minor has an account, write to us and we will delete it.',
        ],
      },
      {
        title: 'Changes to this policy',
        body: [
          'If we change this policy, we will update the date at the top. If a change is important, we will tell you in the app or by email before it applies.',
        ],
      },
    ],
    contactTitle: 'Questions or requests',
    contact: 'Write to us at',
  },
  es: {
    title: 'Política de privacidad',
    description: 'Qué guarda Casawiz sobre ti y tu hogar, quién puede verlo y cómo pedir que se borre.',
    updated: 'Última actualización:',
    summaryTitle: 'En pocas palabras',
    summary: [
      'Guardamos lo que escribes en Casawiz para que tu hogar pueda compartirlo.',
      'No vendemos tu información, no mostramos anuncios ni usamos rastreadores publicitarios.',
      'Las personas de tu hogar ven lo que agregas. Otros hogares no.',
      'Un asistente de IA recibe tu información solo si lo conectas o usas una función de IA.',
      'Puedes pedirnos una copia de tu información o que borremos tu cuenta.',
    ],
    sections: [
      {
        title: 'Quién es responsable',
        body: [
          `${PRIVACY.operator || '[nombre de la persona o empresa responsable]'} administra Casawiz y es responsable de tu información. Esta política cubre la aplicación Casawiz y este sitio web.`,
        ],
      },
      {
        title: 'Qué información recogemos',
        body: [
          [
            ['Los datos básicos de tu cuenta de Google.', 'Cuando entras, Google nos da tu nombre, correo electrónico, foto de perfil y un identificador de cuenta. Nunca recibimos tu contraseña ni pedimos acceso a tu Gmail, contactos, calendario o archivos.'],
            ['Que eres mayor de edad.', 'Al crear una cuenta, te pedimos confirmar que tienes 18 años o más, y guardamos la fecha y la hora en que lo hiciste. No te pedimos tu edad ni tu fecha de nacimiento. Si respondes que tienes menos de 18, no se crea ninguna cuenta.'],
            ['Lo que tú y tu hogar agregan.', 'Tareas, proyectos, notas, recetas, listas de compras y movimientos del presupuesto, como montos, fechas, categorías y forma de pago. Nunca pedimos números de cuentas ni de tarjetas, así que no los escribas en las notas.'],
            ['La actividad del hogar.', 'Quién entró, salió, invitó a alguien, cambió un rol o borró algo, y cuándo. Los propietarios del hogar pueden ver esta lista.'],
            ['El uso de la aplicación.', 'Cuándo entraste por última vez y cuántas veces al día usas cada sección. También registramos eventos como «se completó una tarea», ligados a un número de hogar y nunca a lo que escribiste.'],
            ['Registros técnicos.', 'Nuestros servidores registran tu dirección IP, la página o función solicitada y la hora, para mantener seguro el servicio y corregir problemas.'],
          ],
          'Este sitio web no tiene formularios, cookies ni estadísticas de visitas propias.',
        ],
      },
      {
        title: 'Para qué la usamos',
        body: [
          'Usamos tu información para que puedas entrar, mostrarle a tu hogar lo que comparte, ofrecer las funciones que elijas, proteger el servicio, corregir problemas y entender qué secciones son útiles. No la usamos para publicidad ni para entrenar modelos de IA.',
        ],
      },
      {
        title: 'Quién puede verla',
        body: [
          [
            ['Tu hogar.', 'Sus miembros ven tu nombre, tu correo electrónico y lo que agregas, incluido el presupuesto. Acepta y envía invitaciones solo a personas de confianza.'],
            ['Quienes administran Casawiz.', 'Nuestra página de administración muestra tu nombre, correo, cuándo te uniste y entraste por última vez, los nombres de tus hogares, tus ajustes de IA y asistentes conectados, y si usaste cada sección en los últimos 30 días. No muestra tus tareas, recetas, listas ni presupuesto. Quien mantiene la base de datos podría, técnicamente, llegar a ese contenido, y lo hace solo cuando es necesario para corregir un problema, proteger el servicio o cumplir la ley.'],
            ['Las empresas que hacen funcionar Casawiz.', 'Railway aloja la aplicación y su base de datos. Cloudflare transporta el tráfico entre tú y la aplicación. Google gestiona el inicio de sesión. GitHub aloja este sitio web y puede registrar la dirección IP de los visitantes por seguridad.'],
            ['Las autoridades.', 'Si la ley lo exige, o para proteger los derechos o la seguridad de alguien.'],
          ],
          'No vendemos tu información ni la compartimos con fines publicitarios. Si algún día Casawiz pasa a otra persona o empresa, te avisaremos antes de que pase tu información.',
        ],
      },
      {
        title: 'Asistentes y funciones de IA',
        body: [
          'Son opcionales, y Casawiz funciona sin ellos.',
          [
            ['Asistentes que conectas, como Claude, ChatGPT o Gemini.', 'Primero, un propietario del hogar debe permitirlos. Después, el asistente puede leer lo que autorices: tareas, proyectos, recetas y compras, los nombres de los miembros del hogar, y el presupuesto solo si lo incluyes. Esto puede abarcar cosas que agregaron otros miembros. Lo que lee llega a la empresa que lo ofrece, según la política de privacidad de esa empresa. Puedes desconectarlo cuando quieras.'],
            ['Funciones de IA dentro de la aplicación, si están disponibles.', 'Solo se ejecutan cuando presionas su botón, y la pantalla dice qué servicio de IA recibe la información. Las sugerencias de tareas envían el nombre y la descripción del proyecto. El análisis del presupuesto envía los totales de este mes y del anterior con los nombres y límites de las categorías, sin notas, nombres de personas ni movimientos individuales.'],
          ],
        ],
      },
      {
        title: 'Cookies y tu navegador',
        body: [
          'La aplicación usa una cookie para mantener tu sesión abierta, hasta por 14 días. Conectar un asistente usa cookies de corta duración para completar ese paso. Tu navegador también recuerda el idioma, los colores, el tamaño de letra y si ocultaste una tarjeta de ayuda. Google puede usar sus propias cookies cuando se carga su botón de inicio de sesión. Ninguna de las nuestras es publicitaria.',
        ],
      },
      {
        title: 'Cuánto tiempo la guardamos',
        body: [
          [
            ['Tu cuenta y tu hogar.', 'Mientras los conserves.'],
            ['Artículos de compras, movimientos y categorías del presupuesto que borras.', 'Se eliminan de la base de datos en un día, aproximadamente.'],
            ['Tareas, proyectos y recetas que borras.', 'Desaparecen de la aplicación de inmediato, pero queda una copia oculta en la base de datos hasta que se borre el hogar. Puedes pedirnos que la eliminemos antes.'],
            ['Los conteos diarios de uso.', 'Unos 90 días.'],
            ['Un hogar borrado.', 'Se eliminan sus tareas, proyectos, presupuesto, recetas y listas. Queda un registro de que existió, con su nombre y su lista de actividad.'],
          ],
          'Los registros técnicos se guardan por un tiempo limitado, que definen nuestros servicios de alojamiento. Si existen copias de seguridad, la información borrada puede seguir en ellas hasta que se reemplacen.',
        ],
      },
      {
        title: 'Cómo borrar tu cuenta',
        body: [
          `Escribe a ${PRIVACY.email} desde el correo con el que entras. Eliminamos tu nombre, correo, foto, confirmación de mayoría de edad y conteos de uso, cerramos tu sesión, desconectamos tus asistentes y te retiramos de tus hogares. Si eras la única persona de un hogar, también borramos el hogar.`,
          'Lo que agregaste a un hogar con otros miembros se queda allí para ellos, sin tu nombre. Si eres la única persona propietaria de un hogar con otros miembros, antes alguien más debe pasar a ser propietario.',
        ],
      },
      {
        title: 'Tus derechos',
        body: [
          'Puedes pedirnos ver la información que tenemos sobre ti, recibir una copia, corregirla o eliminarla. También puedes retirar tu autorización u oponerte a cómo la usamos. Los propietarios del hogar pueden descargar el presupuesto en un archivo de Excel desde la aplicación.',
          'Estos derechos vienen de leyes que dependen de dónde vives, como las de muchos países de América Latina, entre ellos Colombia y México, y las de algunos estados de Estados Unidos, como California. Los ofrecemos a todas las personas. Responderemos en el plazo que fije tu ley, quizá debamos confirmar que eres tú, y nunca te trataremos peor por pedirlo.',
          'Si nuestra respuesta no te convence, puedes presentar una queja ante la autoridad de protección de datos de tu país o, en Estados Unidos, ante la fiscalía general de tu estado.',
        ],
      },
      {
        title: 'Dónde está tu información',
        body: [
          'Las empresas que usamos tienen su sede en Estados Unidos y pueden tratar la información allí y en otros países, cuyas leyes pueden ser distintas a las tuyas. Al usar Casawiz, aceptas que tu información se trate en esos lugares.',
        ],
      },
      {
        title: 'Cómo la protegemos',
        body: [
          'Las conexiones con Casawiz están cifradas, los códigos de sesión se guardan de una forma que no se puede leer de vuelta y la información de cada hogar se mantiene separada de la de los demás. Ningún sistema es perfectamente seguro. Si un problema de seguridad afecta tu información, te avisaremos como lo exige la ley.',
        ],
      },
      {
        title: 'Menores de edad',
        body: [
          'Las cuentas de Casawiz son para personas de 18 años o más, y se lo preguntamos a cada persona nueva. Los adultos pueden mencionar a menores en tareas o notas, así que agrega solo lo que tu hogar necesite. Si crees que un menor tiene una cuenta, escríbenos y la borraremos.',
        ],
      },
      {
        title: 'Cambios a esta política',
        body: [
          'Si cambiamos esta política, actualizaremos la fecha del inicio. Si el cambio es importante, te avisaremos en la aplicación o por correo antes de que se aplique.',
        ],
      },
    ],
    contactTitle: 'Preguntas o solicitudes',
    contact: 'Escríbenos a',
  },
};

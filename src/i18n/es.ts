import { SIGNUPS } from '../config';
import type { Messages } from './en';

const open = SIGNUPS === 'open';
const soon = SIGNUPS === 'soon';

export const es: Messages = {
  meta: {
    title: 'Casawiz: tareas, presupuesto y compras de tu familia en un solo lugar',
    description:
      'Casawiz es un organizador compartido para el hogar. Reúne las tareas, el presupuesto, los proyectos, las compras y las recetas de tu familia, en español o inglés.',
    imageAlt: 'La pantalla de inicio de Casawiz en un teléfono, dentro del dibujo de una casa.',
  },
  skip: 'Ir al contenido',
  nav: { label: 'Principal', features: 'Qué incluye', start: 'Cómo empezar', faq: 'Preguntas' },
  demo: 'Probar la demo',
  otherLanguage: { name: 'English', label: 'View this page in English' },
  cta: open ? 'Crear mi hogar' : 'Abrir Casawiz',
  hero: {
    title: 'La casa no debería depender de la memoria de una sola persona',
    text: 'Casawiz reúne las tareas, el presupuesto, los proyectos, las compras y las recetas de tu familia en un solo lugar. Todos ven qué hay que hacer y quién lo hace.',
    note: soon
      ? 'Próximamente. Mientras tanto, recorre la demo.'
      : open
        ? 'Entra con Google. Funciona en el navegador, sin instalar nada.'
        : 'Entra con Google. Las cuentas nuevas necesitan el enlace de invitación de un hogar.',
    houseLabel: 'Secciones de Casawiz',
    phoneAlt:
      'Pantalla de inicio de Casawiz: el presupuesto del mes y las tareas de hoy, como sacar el reciclaje y regar las plantas.',
  },
  rooms: {
    tasks: 'Tareas',
    budget: 'Dinero',
    projects: 'Proyectos',
    shopping: 'Compras',
    recipes: 'Recetas',
    household: 'Hogar',
  },
  tasks: {
    title: 'Nadie tiene que preguntar «¿alguien ya lo hizo?»',
    text: 'Ponle a cada tarea una fecha y una persona. Todos ven la misma lista, y recordar deja de ser trabajo de uno solo.',
    points: [
      'Mira lo que toca hoy, lo que viene y lo atrasado',
      'Abre «Mis tareas» para ver solo las tuyas',
      'Agrega notas para que los detalles no se pierdan en un chat',
    ],
    alt: 'La página de Tareas en un teléfono; cada tarea muestra su fecha y quién la hace.',
  },
  kitchen: {
    title: 'Del «¿qué comemos hoy?» a la lista de compras',
    text: 'Guarda las recetas que tu familia sí cocina. Elige una, pasa sus ingredientes a la lista compartida y quien esté en la tienda ya la tiene.',
    points: [
      'Busca recetas por nombre, ingrediente o etiqueta',
      'Agrupa la lista por tienda: mercado, farmacia, ferretería',
      'Lo que se marca en la tienda les aparece a todos en segundos',
    ],
    recipeAlt: 'Una receta de lasaña en un teléfono, con un botón para agregarla a la lista de compras.',
    shoppingAlt: 'La lista de compras compartida en un teléfono, agrupada en Mercado y Farmacia.',
  },
  budget: {
    title: 'Entérate de cómo va el mes antes de que se acabe',
    text: 'Pensado para quien nunca ha llevado un presupuesto. Anota lo que entró y lo que salió, y mira cuánto queda. Empieza con lo que recuerdes.',
    points: [
      'Pon un límite mensual al mercado, a la diversión o a lo que quieras, y mira cuándo te acercas',
      'El alquiler y el salario se ofrecen de nuevo cada mes, sin volver a escribirlos',
      'Descarga los meses que elijas en un archivo de Excel',
    ],
    alt: 'La página de Presupuesto con los ingresos, los gastos y lo que queda, y una barra para el límite de cada categoría.',
  },
  projects: {
    title: 'Trabajos grandes, en pasos que puedes ir marcando',
    text: 'Un jardín, una mudanza, un gran almuerzo familiar. Divídelo en tareas y subtareas, repártelas y mira cómo se llena la barra.',
    alt: 'Un proyecto llamado Renovar el jardín, a la mitad, con su lista de tareas.',
  },
  assistant: {
    title: '¿Ya hablas con Claude, ChatGPT o Gemini? Pregúntale por tu casa',
    text: 'Conecta tu asistente y podrá consultar y actualizar tu hogar cuando se lo pidas.',
    tryLabel: 'Cosas que puedes decirle',
    examples: [
      '¿Qué está atrasado en Casawiz?',
      'Sugiere tres cenas con nuestras recetas de Casawiz.',
      'Agrega una tarea en Casawiz para llamar al plomero mañana.',
    ],
    controlTitle: 'Tú decides qué puede hacer',
    control: [
      'Está apagado hasta que un propietario del hogar lo permita',
      'Nunca ve el presupuesto, a menos que lo incluyas',
      'Puedes desconectarlo cuando quieras',
    ],
    small:
      'La empresa de tu asistente recibe lo que este lee. Los planes y países que permiten conectarlo dependen de cada empresa.',
  },
  start: {
    title: 'Tres pasos y ya están todos',
    steps: open
      ? [
          { title: 'Entra con Google', text: 'Sin otra contraseña que recordar.' },
          { title: 'Ponle nombre a tu hogar', text: 'Es el espacio que comparte tu familia.' },
          {
            title: 'Envía un enlace de invitación',
            text: 'Cada persona abre su enlace y entra con su propia cuenta.',
          },
        ]
      : [
          {
            title: 'Abre tu enlace de invitación',
            text: 'Te lo envía alguien que ya tiene un hogar en Casawiz.',
          },
          { title: 'Entra con Google', text: 'Sin otra contraseña que recordar.' },
          {
            title: 'Invita a los tuyos',
            text: 'Los propietarios del hogar crean un enlace para cada persona que se une.',
          },
        ],
  },
  everyone: {
    title: 'Fácil de usar para toda la familia',
    items: [
      { title: 'Español e inglés', text: 'Cada persona elige el suyo y puede cambiarlo cuando quiera.' },
      { title: 'Letra grande', text: 'Botones amplios, palabras claras y un tamaño de letra mayor en Ajustes.' },
      { title: 'Claro u oscuro', text: 'Sigue a tu teléfono, o elige el que prefieras.' },
      { title: 'Nada que instalar', text: 'Se abre en el navegador del teléfono, la tableta o la computadora.' },
    ],
  },
  faq: {
    title: 'Lo primero que la gente pregunta',
    items: [
      open
        ? {
            q: '¿Cualquiera puede registrarse?',
            a: 'Sí. Entra con tu cuenta de Google, crea tu hogar e invita a las personas con las que vives.',
          }
        : {
            q: '¿Cualquiera puede registrarse?',
            a: soon
              ? 'Todavía no. Casawiz estará disponible próximamente.'
              : 'Todavía no. Por ahora, las personas nuevas necesitan un enlace de invitación de alguien que ya tenga un hogar en Casawiz. Si ya tienes cuenta, puedes entrar como siempre.',
          },
      {
        q: '¿Quién puede ver nuestra información?',
        a: 'Las tareas, el presupuesto, las recetas y las listas son de tu hogar, y solo sus miembros pueden abrirlos en la aplicación. Otros hogares no pueden ver el tuyo.',
      },
      {
        q: '¿Se conecta con mi banco?',
        a: 'No. Tú escribes tus ingresos y gastos, así que Casawiz nunca te pide datos bancarios.',
      },
      {
        q: '¿Cada persona necesita su propia cuenta?',
        a: 'Sí. Cada quien entra con su cuenta de Google, y así se le pueden asignar tareas.',
      },
      {
        q: '¿Puedo estar en más de un hogar?',
        a: 'Sí. Puedes cambiar de uno a otro, por ejemplo entre tu casa y la de tus padres.',
      },
      {
        q: '¿Tengo que usar la inteligencia artificial?',
        a: 'No. Todo lo que ves en esta página funciona sin un asistente.',
      },
    ],
  },
  closing: {
    title: 'Que la casa esté en la lista de todos',
    note: soon
      ? 'Próximamente. Mientras tanto, recorre la demo.'
      : open
        ? 'Entra con Google para crear tu hogar.'
        : '¿Tienes cuenta o un enlace de invitación? Ya puedes entrar.',
  },
  footer: {
    text: 'Un organizador compartido para quienes viven contigo.',
    sample: 'La familia Rivera y todo lo que aparece en las capturas es ficticio.',
  },
  notFound: { title: 'Esta habitación no existe', text: 'Puede que la página haya cambiado de lugar.', back: 'Ir a la página de inicio' },
};

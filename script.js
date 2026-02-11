
const QUESTIONS = [
  /* =======================
     UF1 (40)
     ======================= */
  {
    id: "UF1-001",
    uf: "UF1",
    priority: "alta",
    text:
      "En un equipo te pasan un fichero `landing.html` con algo de CSS y un script para animaciones. No hay lógica de servidor. ¿Qué definición encaja mejor con lo que es ese fichero?",
    options: {
      A: "Un sitio web, porque contiene navegación entre varias páginas y recursos en un servidor.",
      B: "Una página web: un archivo .html con HTML y opcionalmente CSS/JavaScript.",
      C: "Una aplicación web SPA, porque JavaScript siempre implica SPA.",
    },
    correct: "B",
    explanation:
      "Una página web es un archivo .html con HTML y opcionalmente CSS/JS. Que lleve JS no la convierte automáticamente en SPA.",
  },
  {
    id: "UF1-002",
    uf: "UF1",
    priority: "alta",
    text:
      "Un cliente pide una web “sin base de datos” donde el servidor envía el HTML tal cual está en el fichero, sin procesar plantillas. ¿Cómo se clasifica esa página?",
    options: {
      A: "Dinámica, porque la interactividad siempre implica servidor.",
      B: "SPA, porque no hay servidor.",
      C: "Estática, porque no se genera por lógica de servidor.",
    },
    correct: "C",
    explanation:
      "Estática: el servidor entrega el archivo tal cual, sin procesamiento de plantillas ni lógica de servidor.",
  },
  {
    id: "UF1-003",
    uf: "UF1",
    priority: "alta",
    text:
      "Tienes plantillas en el servidor (por ejemplo con Java/PHP) que al pedir una URL ejecutan código y generan HTML como respuesta. ¿Qué tipo de página es?",
    options: {
      A: "Dinámica: el servidor ejecuta código y genera HTML antes de enviarlo.",
      B: "Estática: depende solo del contenido del archivo .html.",
      C: "SPA: siempre se descarga el cliente una vez.",
    },
    correct: "A",
    explanation:
      "Dinámica: se genera a partir de la lógica de servidor (plantillas + ejecución) y el resultado es HTML.",
  },
  {
    id: "UF1-004",
    uf: "UF1",
    priority: "alta",
    text:
      "Tienes un conjunto de páginas alojadas en un servidor que principalmente muestran contenido informativo (texto, imágenes, vídeos) y navegar por enlaces. ¿Qué término es el más adecuado?",
    options: {
      A: "Aplicación web, porque si hay formularios ya es una app.",
      B: "Sitio web (portal): conjunto de páginas, normalmente informativo.",
      C: "Cliente SPA, porque la navegación es por enlaces.",
    },
    correct: "B",
    explanation:
      "Sitio web: conjunto de páginas alojadas en un servidor, típicamente informativo, con navegación y formularios simples.",
  },
  {
    id: "UF1-005",
    uf: "UF1",
    priority: "alta",
    text:
      "Una plataforma permite gestionar tareas (crear, editar, eliminar, filtrar) y se comporta como software. ¿Qué la diferencia de un sitio web?",
    options: {
      A: "Una aplicación web ofrece funcionalidades/tareas específicas más allá de lo informativo.",
      B: "Un sitio web siempre tiene autenticación, una aplicación web no.",
      C: "Una aplicación web no usa HTML/CSS, solo JavaScript.",
    },
    correct: "A",
    explanation:
      "Aplicación web: diseñada para realizar tareas y ofrecer funcionalidad, no solo informar.",
  },
  {
    id: "UF1-006",
    uf: "UF1",
    priority: "alta",
    text:
      "En una app multipágina, al entrar a otra sección notas refresco completo y se vuelve a descargar HTML/CSS/JS y contenido. ¿Qué describe eso?",
    options: {
      A: "SPA: se descargan solo datos nuevos sin recargar la página.",
      B: "Aplicación multipágina: cada sección implica carga completa.",
      C: "Sitio estático: el servidor nunca procesa nada.",
    },
    correct: "B",
    explanation:
      "Multipágina: cada navegación implica nueva carga completa de recursos (HTML/CSS/JS + contenido).",
  },
  {
    id: "UF1-007",
    uf: "UF1",
    priority: "alta",
    text:
      "En una SPA, la primera carga tarda más y luego moverte por secciones no recarga la página; solo llegan datos nuevos. ¿Qué característica clave lo explica?",
    options: {
      A: "La lógica de cliente se descarga una vez; luego solo se descargan datos.",
      B: "El servidor envía siempre HTML completo en cada navegación.",
      C: "Las SPAs no usan JavaScript, por eso no recargan.",
    },
    correct: "A",
    explanation:
      "SPA: cliente (HTML/CSS/JS) se descarga una vez, luego las peticiones suelen ser de datos.",
  },
  {
    id: "UF1-008",
    uf: "UF1",
    priority: "alta",
    text:
      "En una aplicación web compleja, ¿qué parte implementa la lógica de negocio y el almacenamiento permanente (BD, etc.)?",
    options: {
      A: "Front-end / lógica de cliente.",
      B: "Back-end / lógica de servidor.",
      C: "CSS, porque controla el diseño y la estructura.",
    },
    correct: "B",
    explanation:
      "La lógica de servidor (back-end) gestiona negocio y persistencia (bases de datos, etc.).",
  },
  {
    id: "UF1-009",
    uf: "UF1",
    priority: "alta",
    text:
      "¿Cuál es una tarea típica de la lógica de cliente (front-end) en una app web?",
    options: {
      A: "Guardar datos permanentemente en una base de datos.",
      B: "Implementar reglas de negocio y procesos internos de servidor.",
      C: "Mostrar datos al usuario y obtener entradas mediante la interfaz web.",
    },
    correct: "C",
    explanation:
      "Front-end: UI, interacción, envío/recepción de datos con el servidor y presentación.",
  },
  {
    id: "UF1-010",
    uf: "UF1",
    priority: "alta",
    text:
      "Te piden identificar las 3 tecnologías base del desarrollo en entorno cliente (según el temario). ¿Cuál combinación es la correcta?",
    options: {
      A: "HTML, CSS y JavaScript.",
      B: "PHP, MySQL y JavaScript.",
      C: "Java, HTML y XML.",
    },
    correct: "A",
    explanation:
      "Tecnologías base: HTML (estructura), CSS (estilos), JavaScript (funcionalidad).",
  },
  {
    id: "UF1-011",
    uf: "UF1",
    priority: "alta",
    text:
      "El temario recalca que una app web suele ser relativamente independiente del SO. ¿Cuál matiz es el correcto?",
    options: {
      A: "Es totalmente idéntica siempre: si funciona en un navegador, da igual el dispositivo.",
      B: "Depende: puede usar APIs/dispositivos (cámara, acelerómetro) no disponibles en todos los entornos.",
      C: "No puede funcionar en móviles porque son otro sistema operativo.",
    },
    correct: "B",
    explanation:
      "La independencia es relativa: el navegador ayuda, pero APIs de dispositivo pueden variar.",
  },
  {
    id: "UF1-012",
    uf: "UF1",
    priority: "alta",
    text:
      "En compatibilidad entre navegadores, ¿qué problema típico destaca el temario?",
    options: {
      A: "Los estándares web no cambian nunca, así que todo funciona igual siempre.",
      B: "Como los estándares evolucionan, algunas características recientes pueden no funcionar igual en todos los navegadores.",
      C: "Solo Chrome soporta estándares web; el resto no.",
    },
    correct: "B",
    explanation:
      "Estándares evolucionan continuamente, y lo nuevo puede tener soporte desigual.",
  },
  {
    id: "UF1-013",
    uf: "UF1",
    priority: "alta",
    text:
      "¿Qué ventaja típica de las aplicaciones web se menciona respecto a instalaciones?",
    options: {
      A: "Necesitan instalación y permisos de administrador.",
      B: "No requieren instalación: la mayoría de dispositivos tienen navegador.",
      C: "Solo funcionan si se instalan como app nativa.",
    },
    correct: "B",
    explanation:
      "Universalidad: no necesitan instalación, suelen ser accesibles desde navegador.",
  },
  {
    id: "UF1-014",
    uf: "UF1",
    priority: "alta",
    text:
      "“Las actualizaciones pasan a estar disponibles simplemente al recargar la página”. Esto se refiere a:",
    options: {
      A: "Actualizaciones transparentes para el usuario en aplicaciones web.",
      B: "Necesidad de reinstalar el navegador para actualizar la web.",
      C: "Que el servidor nunca cambia el código.",
    },
    correct: "A",
    explanation:
      "Actualizaciones transparentes: recargar y ya tienes cambios (sin instalar nada).",
  },
  {
    id: "UF1-015",
    uf: "UF1",
    priority: "alta",
    text:
      "Un compañero intenta ejecutar `alert('hola')` en NodeJS y falla. ¿Cuál explicación encaja con el temario?",
    options: {
      A: "NodeJS es solo el motor de JS y no incluye APIs del navegador como window/DOM.",
      B: "NodeJS no ejecuta JavaScript, solo TypeScript.",
      C: "alert solo falla si no usas CSS.",
    },
    correct: "A",
    explanation:
      "NodeJS no tiene window/DOM ni APIs de navegador; es un runtime distinto.",
  },
  {
    id: "UF1-016",
    uf: "UF1",
    priority: "alta",
    text:
      "¿Cuál de estos sería un ejemplo de API del navegador que NodeJS no trae por defecto?",
    options: {
      A: "window y funciones relacionadas con el DOM.",
      B: "El operador + y los tipos primitivos.",
      C: "JSON.stringify y JSON.parse.",
    },
    correct: "A",
    explanation:
      "window/DOM y muchas Web APIs no existen en NodeJS por defecto.",
  },
  {
    id: "UF1-017",
    uf: "UF1",
    priority: "alta",
    text:
      "Al instalar NodeJS, ¿qué herramienta clave se instala para gestionar paquetes?",
    options: {
      A: "NPM (Node Package Manager).",
      B: "Composer.",
      C: "pip.",
    },
    correct: "A",
    explanation:
      "NodeJS incluye NPM para instalar paquetes desde un repositorio central.",
  },
  {
    id: "UF1-018",
    uf: "UF1",
    priority: "alta",
    text:
      "El temario diferencia instalaciones de paquetes NPM. ¿Cuál opción describe un paquete local típico?",
    options: {
      A: "Suele ser un programa ejecutable global para el sistema.",
      B: "Suele ser una librería/dependencia del proyecto (no ejecutable).",
      C: "Siempre es un driver del navegador.",
    },
    correct: "B",
    explanation:
      "Paquetes locales suelen ser dependencias del proyecto (librerías).",
  },
  {
    id: "UF1-019",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué tecla/atajo menciona el temario para abrir herramientas de desarrollo en el navegador?",
    options: {
      A: "F12 (y en macOS Alt+Cmd+I).",
      B: "Ctrl+S (y en macOS Cmd+S).",
      C: "Alt+F4 (y en macOS Cmd+Q).",
    },
    correct: "A",
    explanation:
      "DevTools: F12; macOS: Alt+Cmd+I.",
  },
  {
    id: "UF1-020",
    uf: "UF1",
    priority: "alta",
    text:
      "En el caso práctico del temario: una URL muestra una página completa (HTML/CSS/JS) y otra devuelve datos JSON. ¿Qué diferencia conceptual se está comparando?",
    options: {
      A: "Aplicación cliente (front-end) vs API de servidor (datos).",
      B: "CSS dinámico vs CSS estático.",
      C: "REST vs SOAP en el navegador.",
    },
    correct: "A",
    explanation:
      "Cliente: página completa; API: datos (habitualmente JSON) para consumir.",
  },
  {
    id: "UF1-021",
    uf: "UF1",
    priority: "media",
    text:
      "Según el temario, ¿qué herramienta de control de versiones se usa con diferencia en desarrollo web?",
    options: {
      A: "git (a menudo con GitHub/GitLab/Bitbucket).",
      B: "SVN únicamente, porque git ya no se usa.",
      C: "FTP, porque controla versiones automáticamente.",
    },
    correct: "A",
    explanation:
      "Control de versiones: git es la herramienta más usada, con plataformas tipo GitHub.",
  },
  {
    id: "UF1-022",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué describe mejor TDD (desarrollo guiado por pruebas) según el temario?",
    options: {
      A: "Escribir primero el CSS, luego HTML y al final tests.",
      B: "Escribir tests antes que el código, luego implementar y refactorizar.",
      C: "No hacer tests y confiar en el usuario final.",
    },
    correct: "B",
    explanation:
      "TDD: 1) tests, 2) código para pasar tests, 3) refactor.",
  },
  {
    id: "UF1-023",
    uf: "UF1",
    priority: "media",
    text:
      "Integración continua (CI) en el temario se define como combinar:",
    options: {
      A: "Control de versiones + pruebas para integrar cambios automáticamente con frecuencia.",
      B: "Solo CSS + HTML para publicar más rápido.",
      C: "Solo bases de datos + copias de seguridad.",
    },
    correct: "A",
    explanation:
      "CI: integra cambios frecuentes usando repositorio y ejecución automática de tests.",
  },
  {
    id: "UF1-024",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué diferencia esencial hay entre integración continua y despliegue/entrega continua según el temario?",
    options: {
      A: "No hay diferencia, son sinónimos siempre.",
      B: "Entrega/despliegue continuo añade publicar/desplegar si los tests van bien.",
      C: "Integración continua solo existe en Windows.",
    },
    correct: "B",
    explanation:
      "Entrega/despliegue continuo va más allá: además de test, publica/despliega.",
  },
  {
    id: "UF1-025",
    uf: "UF1",
    priority: "media",
    text:
      "Estás en una discusión sobre “tipos de aplicaciones web” y alguien confunde 'página web' y 'sitio web'. ¿Qué frase corrige mejor?",
    options: {
      A: "Una página web es siempre un conjunto de páginas alojadas en un servidor.",
      B: "Un sitio web es una sola página .html; una página web es el conjunto.",
      C: "Una página web es un archivo .html; un sitio web es un conjunto de páginas alojadas en un servidor.",
    },
    correct: "C",
    explanation:
      "Página: archivo .html. Sitio: conjunto de páginas en un servidor.",
  },
  {
    id: "UF1-026",
    uf: "UF1",
    priority: "media",
    text:
      "En el temario, un sitio web puede tener autenticación, pero normalmente…",
    options: {
      A: "Solo para acceder a contenido privado/restringido, no para funcionalidad tipo app compleja.",
      B: "Para ejecutar lógica de negocio completa en el navegador.",
      C: "Porque sin autenticación no se puede usar HTML.",
    },
    correct: "A",
    explanation:
      "El temario lo menciona como posible característica avanzada, pero sigue siendo informativo.",
  },
  {
    id: "UF1-027",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué par de términos asocia el temario con lógica de servidor y lógica de cliente?",
    options: {
      A: "Servidor = front-end; Cliente = back-end.",
      B: "Servidor = back-end; Cliente = front-end.",
      C: "Servidor = CSS; Cliente = HTML.",
    },
    correct: "B",
    explanation:
      "Servidor/back-end y cliente/front-end.",
  },
  {
    id: "UF1-028",
    uf: "UF1",
    priority: "media",
    text:
      "Un alumno dice: “Una SPA siempre devuelve menos información que la API”. Según el caso práctico del temario, lo correcto sería:",
    options: {
      A: "Es falso: el cliente puede mostrar más información al usuario que una respuesta JSON concreta (depende del caso).",
      B: "Es cierto: la API siempre devuelve todo y el cliente nada.",
      C: "Da igual porque HTML no puede mostrar datos.",
    },
    correct: "A",
    explanation:
      "En el caso práctico, la URL cliente mostraba más info al usuario que la respuesta JSON concreta.",
  },
  {
    id: "UF1-029",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué idea recoge mejor el concepto de 'universalidad' en apps web?",
    options: {
      A: "Solo funcionan en el SO en el que se desarrollan.",
      B: "Se distribuyen como instaladores .exe o .dmg.",
      C: "Son accesibles desde la mayoría de dispositivos porque casi todos tienen navegador.",
    },
    correct: "C",
    explanation:
      "Universalidad: navegador en casi todos los dispositivos → acceso sin instalación.",
  },
  {
    id: "UF1-030",
    uf: "UF1",
    priority: "media",
    text:
      "En el temario se menciona que NodeJS no trae APIs del navegador, pero se puede…",
    options: {
      A: "Instalar librerías que emulen algunas funcionalidades o equivalentes.",
      B: "Activar un flag oculto para que aparezca window y DOM siempre.",
      C: "Compilar HTML a NodeJS para tener alert().",
    },
    correct: "A",
    explanation:
      "Se pueden usar librerías para emular ciertas APIs/funcionalidades.",
  },
  {
    id: "UF1-031",
    uf: "UF1",
    priority: "media",
    text:
      "Si un paquete NPM se instala a nivel de sistema/usuario, normalmente será…",
    options: {
      A: "Un ejecutable (herramienta) que puedes lanzar por línea de comandos.",
      B: "Una librería interna no ejecutable.",
      C: "Un archivo HTML para producción.",
    },
    correct: "A",
    explanation:
      "Global/usuario: suelen ser herramientas ejecutables (p.ej. crear proyectos).",
  },
  {
    id: "UF1-032",
    uf: "UF1",
    priority: "media",
    text:
      "En el mapa conceptual de UF1 se mencionan tecnologías de intercambio de datos. ¿Cuál par encaja mejor con ese concepto?",
    options: {
      A: "JSON y XML.",
      B: "HTML y CSS.",
      C: "Git y GitHub Actions.",
    },
    correct: "A",
    explanation:
      "JSON/XML son formatos comunes para intercambio de datos.",
  },
  {
    id: "UF1-033",
    uf: "UF1",
    priority: "media",
    text:
      "Un compañero dice que una página estática “no puede tener interactividad”. Según el temario, lo correcto es:",
    options: {
      A: "Sí puede: puede tener interactividad con JavaScript aunque sea estática.",
      B: "No puede: si hay JS ya es dinámica por servidor.",
      C: "Solo puede con PHP incrustado.",
    },
    correct: "A",
    explanation:
      "Estática: no generada por servidor; puede tener JS e interactividad.",
  },
  {
    id: "UF1-034",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué ejemplo del temario se clasifica como aplicación web SPA por funcionamiento?",
    options: {
      A: "Wikipedia.",
      B: "Gmail.",
      C: "Un portal de noticias multipágina.",
    },
    correct: "B",
    explanation:
      "En el temario, Gmail se pone como app web con cliente SPA.",
  },
  {
    id: "UF1-035",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué ejemplo del temario se describe como aplicación web multipágina?",
    options: {
      A: "GitHub (en el ejemplo de definición).",
      B: "Gmail.",
      C: "Una API que devuelve JSON.",
    },
    correct: "A",
    explanation:
      "El temario lo ejemplifica como multi-página (carga completa al cambiar sección).",
  },
  {
    id: "UF1-036",
    uf: "UF1",
    priority: "media",
    text:
      "En el temario, Wikipedia se describe como…",
    options: {
      A: "Aplicación web SPA generada estáticamente.",
      B: "Sitio web informativo generado dinámicamente (contenido en BD + servidor genera páginas).",
      C: "API de servidor en formato YAML.",
    },
    correct: "B",
    explanation:
      "Wikipedia: sitio informativo, dinámico por servidor según el temario.",
  },
  {
    id: "UF1-037",
    uf: "UF1",
    priority: "media",
    text:
      "Cuando una app usa HTML/CSS/JS en el navegador para interfaz y manda/recibe datos con el servidor, estamos describiendo principalmente el papel de:",
    options: {
      A: "La lógica de cliente (front-end) comunicándose con la lógica de servidor.",
      B: "La lógica de servidor dibujando la interfaz con CSS.",
      C: "El compilador de TypeScript en el navegador sin servidor.",
    },
    correct: "A",
    explanation:
      "Cliente: UI y comunicación; servidor: negocio y persistencia.",
  },
  {
    id: "UF1-038",
    uf: "UF1",
    priority: "media",
    text:
      "¿Qué frase refleja mejor la relación entre estándares web y compatibilidad?",
    options: {
      A: "Como los estándares no se actualizan, no hay problemas.",
      B: "Los estándares se actualizan y lo nuevo puede tener soporte desigual.",
      C: "La compatibilidad depende solo del sistema operativo, no del navegador.",
    },
    correct: "B",
    explanation:
      "El temario insiste en la evolución constante y compatibilidad alta pero no perfecta.",
  },
  {
    id: "UF1-039",
    uf: "UF1",
    priority: "media",
    text:
      "Te dicen: “Una web con login siempre es una aplicación web”. Según el temario, lo correcto es:",
    options: {
      A: "Falso: un sitio web puede tener autenticación solo para acceder a contenido privado, sin ser una app compleja.",
      B: "Verdadero: la autenticación convierte cualquier web en app.",
      C: "Depende de si usa CSS.",
    },
    correct: "A",
    explanation:
      "Un sitio web puede incluir login para contenido restringido y seguir siendo principalmente informativo.",
  },
  {
    id: "UF1-040",
    uf: "UF1",
    priority: "media",
    text:
      "En CI, el temario menciona herramientas típicas. ¿Cuál combinación encaja mejor?",
    options: {
      A: "GitHub Actions o Travis CI.",
      B: "Photoshop o Illustrator.",
      C: "Excel o PowerPoint.",
    },
    correct: "A",
    explanation:
      "Ejemplos de herramientas de integración continua mencionadas en el temario.",
  },

  /* =======================
     UF2 (40)
     ======================= */
  {
    id: "UF2-001",
    uf: "UF2",
    priority: "alta",
    text:
      "Un compañero mete JS en un HTML y pregunta si hace falta `type=\"script\"` dentro de `<script>`. Según el temario, ¿qué es correcto?",
    options: {
      A: "No es necesario indicar `type=\"script\"` en `<script>` para JavaScript.",
      B: "Siempre es obligatorio `type=\"script\"` o el navegador no ejecuta nada.",
      C: "Solo se ejecuta si se pone `type=\"node\"`.",
    },
    correct: "A",
    explanation:
      "El temario indica que no es necesario el atributo type para script JS normal.",
  },
  {
    id: "UF2-002",
    uf: "UF2",
    priority: "alta",
    text:
      "Te pasan un fichero `main.js` que quieres ejecutar en NodeJS y también cargar en una página. ¿Cómo se carga desde HTML un fichero externo JS según el temario?",
    options: {
      A: "Con `<js src=\"main.js\">`.",
      B: "Con `<script src=\"RUTA_ARCHIVO.js\"></script>`.",
      C: "Con `<link rel=\"script\" href=\"main.js\">`.",
    },
    correct: "B",
    explanation:
      "Carga externa con `<script src=\"...\">`.",
  },
  {
    id: "UF2-003",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué conjunto de caracteres puede aparecer en nombres de variables según el temario?",
    options: {
      A: "Solo letras; números y símbolos están prohibidos.",
      B: "Letras, dígitos y los caracteres `$` y `_` (no puede empezar por dígito).",
      C: "Cualquier símbolo, incluyendo `-` y espacios, si va entre comillas.",
    },
    correct: "B",
    explanation:
      "Reglas: letras/dígitos/$/_; primer carácter no puede ser dígito.",
  },
  {
    id: "UF2-004",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué afirmación describe mejor `var` frente a `let` según el temario?",
    options: {
      A: "`var` tiene ámbito de función; `let` tiene ámbito de bloque (recomendado).",
      B: "`var` tiene ámbito de bloque; `let` tiene ámbito global siempre.",
      C: "`var` y `let` son idénticos, solo cambia el nombre.",
    },
    correct: "A",
    explanation:
      "`var` → function scope; `let` → block scope.",
  },
  {
    id: "UF2-005",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué diferencia principal marca `const` según el temario?",
    options: {
      A: "Tiene el mismo ámbito que `let`, pero su valor no puede reasignarse.",
      B: "Solo existe dentro de funciones, nunca en bloques.",
      C: "Permite reasignar pero impide leer el valor.",
    },
    correct: "A",
    explanation:
      "`const` se comporta como `let` en ámbito, pero no permite reasignación.",
  },
  {
    id: "UF2-006",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario recomienda una regla clara sobre bucles. ¿Cuál es?",
    options: {
      A: "Usar `var` siempre en bucles para que sea más rápido.",
      B: "Usar `let` siempre que vayas a usar una variable en un bucle (iterador o auxiliar).",
      C: "Usar `const` como variable iteradora y reasignarla.",
    },
    correct: "B",
    explanation:
      "Recomendación explícita del temario: `let` en bucles.",
  },
  {
    id: "UF2-007",
    uf: "UF2",
    priority: "alta",
    text:
      "Según el temario, JavaScript busca variables por ámbito léxico (lexical scope). ¿Qué significa en la práctica?",
    options: {
      A: "Busca primero en variables locales/parámetros, luego sube niveles hasta llegar al global o al módulo.",
      B: "Busca primero en Internet (CDN) y luego en el archivo local.",
      C: "Busca solo en el objeto global, ignorando lo local.",
    },
    correct: "A",
    explanation:
      "Lexical scope: resolución desde el ámbito local hacia fuera hasta global/módulo.",
  },
  {
    id: "UF2-008",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué problema señala el temario si asignas a una variable no declarada (sin let/const/var)?",
    options: {
      A: "JavaScript crea automáticamente una variable en el objeto global, con consecuencias inesperadas.",
      B: "No ocurre nada, simplemente se declara como `let` automáticamente.",
      C: "Se convierte en una constante inmutable.",
    },
    correct: "A",
    explanation:
      "Asignar sin declarar puede crear global implícita.",
  },
  {
    id: "UF2-009",
    uf: "UF2",
    priority: "alta",
    text:
      "Para evitar el problema de variables no declaradas, el temario menciona una solución además de declarar siempre. ¿Cuál?",
    options: {
      A: "Poner `\"use strict\";` al principio para que asigne 0 por defecto.",
      B: "Poner `\"use strict\";` para que lanzar un error al asignar a variable no declarada.",
      C: "Poner `\"use strict\";` para activar jQuery automáticamente.",
    },
    correct: "B",
    explanation:
      "Modo estricto: error si intentas asignar a variable no declarada.",
  },
  {
    id: "UF2-010",
    uf: "UF2",
    priority: "alta",
    text:
      "El operador `+` tiene un comportamiento especial con strings. ¿Qué pasa con `'1' + 2` según el temario?",
    options: {
      A: "Da 3 porque convierte ambos a number siempre.",
      B: "Da error de tipos porque JS es tipado estático.",
      C: "Da `'12'` porque concatena si uno es string y convierte el otro a string.",
    },
    correct: "C",
    explanation:
      "+ concatena si hay string; otros operadores suelen convertir a número.",
  },
  {
    id: "UF2-011",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué ocurre con `6 - '2'` o `'4' / '2'` según el temario?",
    options: {
      A: "Los operadores `-` y `/` suelen convertir a número y funcionan (4 y 2).",
      B: "Se concatenan como strings igual que `+`.",
      C: "Siempre dan NaN porque hay strings.",
    },
    correct: "A",
    explanation:
      "Excepto `+`, los operadores aritméticos convierten a número.",
  },
  {
    id: "UF2-012",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario enumera tipos primitivos. ¿Cuál lista es correcta?",
    options: {
      A: "number, bigint, string, boolean, null, undefined, symbol.",
      B: "array, function, class, promise, module.",
      C: "html, css, js, json, xml.",
    },
    correct: "A",
    explanation:
      "Primitivos: number, bigint, string, boolean, null, undefined, symbol.",
  },
  {
    id: "UF2-013",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué categoría incluye arrays y funciones según el temario?",
    options: {
      A: "object (incluye objetos, arrays y funciones).",
      B: "string (todo en JS es string).",
      C: "boolean (porque true/false lo controla todo).",
    },
    correct: "A",
    explanation:
      "En JS, arrays y funciones entran en object (son objetos).",
  },
  {
    id: "UF2-014",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario pone el ejemplo de `prompt` devolviendo string. Si haces `let edadMasDiez = edad + 10`, ¿qué peligro hay?",
    options: {
      A: "Se concatenará (por ejemplo '40' + 10 => '4010') en vez de sumar.",
      B: "Se convierte automáticamente a bigint.",
      C: "Siempre lanza excepción si sumas un número con string.",
    },
    correct: "A",
    explanation:
      "Tipado dinámico + operador `+` como concatenación cuando hay string.",
  },
  {
    id: "UF2-015",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario muestra conversiones especiales. ¿Qué conversión es correcta?",
    options: {
      A: "`null` se convierte a 0; `undefined` a NaN; `true/false` a 1/0.",
      B: "`undefined` se convierte a 0; `null` a NaN; `true` a 2.",
      C: "Nunca hay conversiones implícitas en JavaScript.",
    },
    correct: "A",
    explanation:
      "Tabla de conversiones: undefined→NaN, null→0, true/false→1/0.",
  },
  {
    id: "UF2-016",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario propone métodos típicos para convertir strings a número. ¿Cuál opción encaja?",
    options: {
      A: "parseInt / parseFloat / Number(...) (según el caso).",
      B: "toUpperCase / trim / split.",
      C: "JSON.stringify / JSON.parse.",
    },
    correct: "A",
    explanation:
      "Conversión a número: parseInt, parseFloat, Number, etc.",
  },
  {
    id: "UF2-017",
    uf: "UF2",
    priority: "media",
    text:
      "En `this`, el temario explica que con callbacks puede fallar el contexto. En un `setTimeout(function(){...})` dentro de un método, ¿qué suele pasar si no haces nada?",
    options: {
      A: "`this` apunta al objeto del método siempre, porque se llama como `obj.metodo()`.",
      B: "`this` puede perderse y apuntar al objeto global (o undefined en modo estricto) al ejecutar el callback.",
      C: "`this` se convierte en el número de milisegundos del temporizador.",
    },
    correct: "B",
    explanation:
      "El callback se ejecuta sin referencia al objeto → this no es el esperado.",
  },
  {
    id: "UF2-018",
    uf: "UF2",
    priority: "media",
    text:
      "Según el temario, ¿cómo puedes forzar el contexto correcto en una función callback (ej. setTimeout)?",
    options: {
      A: "Con `bind` (enlace explícito) para que `this` sea el objeto deseado.",
      B: "Con `export` e `import`.",
      C: "Con `JSON.parse`.",
    },
    correct: "A",
    explanation:
      "bind/call/apply son enlaces explícitos para controlar `this`.",
  },
  {
    id: "UF2-019",
    uf: "UF2",
    priority: "media",
    text:
      "El temario dice que una alternativa más intuitiva para el caso de `this` en callbacks es:",
    options: {
      A: "Usar función flecha en el callback para heredar `this` del ámbito exterior.",
      B: "Usar `var` en vez de `let`.",
      C: "Poner el callback en un fichero CSS.",
    },
    correct: "A",
    explanation:
      "La flecha no define su propio `this`, hereda el del ámbito externo.",
  },
  {
    id: "UF2-020",
    uf: "UF2",
    priority: "media",
    text:
      "Orden de reglas para determinar `this` (según temario). ¿Cuál opción aparece como 'última' regla?",
    options: {
      A: "Si no aplica nada anterior, `this` es el objeto global o `undefined` en modo estricto.",
      B: "Si usas `new`, `this` siempre es global.",
      C: "Si usas enlace implícito, `this` es siempre `null`.",
    },
    correct: "A",
    explanation:
      "Regla final: global/undefined (strict) si no hay new/explicito/implícito.",
  },
  {
    id: "UF2-021",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario insiste: en JavaScript no existen clases 'clásicas' como en Java/C++. Entonces, ¿qué hay realmente?",
    options: {
      A: "Solo existen objetos enlazados mediante prototipos (herencia prototípica).",
      B: "Solo existen interfaces, no objetos.",
      C: "Solo existen structs inmutables.",
    },
    correct: "A",
    explanation:
      "JS: objetos + prototipos. La sintaxis class es azúcar, pero es prototípico.",
  },
  {
    id: "UF2-022",
    uf: "UF2",
    priority: "media",
    text:
      "La sintaxis `class` existe, pero el temario aclara que sirve para…",
    options: {
      A: "Crear herencia clásica real igual que Java.",
      B: "Facilitar a gente de OO clásico, aunque por debajo sigue siendo prototipos.",
      C: "Evitar que existan objetos en JS.",
    },
    correct: "B",
    explanation:
      "class da apariencia OO clásica, pero sigue siendo prototípico.",
  },
  {
    id: "UF2-023",
    uf: "UF2",
    priority: "media",
    text:
      "Si extiendes una clase y sobrescribes su constructor, el temario recalca que debes:",
    options: {
      A: "Llamar a `super(...)` para invocar el constructor del prototipo/clase base.",
      B: "Eliminar `extends` y poner `var`.",
      C: "Poner `use strict` dos veces.",
    },
    correct: "A",
    explanation:
      "Regla: si sobrescribes constructor en subclass, llama a super.",
  },
  {
    id: "UF2-024",
    uf: "UF2",
    priority: "alta",
    text:
      "JSON en el temario se define como un formato…",
    options: {
      A: "Binario y comprimido para imágenes.",
      B: "Basado en texto para representar objetos, muy usado cliente-servidor.",
      C: "Exclusivo de CSS para estilos.",
    },
    correct: "B",
    explanation:
      "JSON: texto para representar objetos, esencial en intercambio de datos.",
  },
  {
    id: "UF2-025",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué hace `JSON.stringify` según el temario?",
    options: {
      A: "Convierte JSON a objeto JavaScript.",
      B: "Convierte un objeto JavaScript a cadena JSON.",
      C: "Convierte un número a boolean.",
    },
    correct: "B",
    explanation:
      "stringify: objeto → string JSON.",
  },
  {
    id: "UF2-026",
    uf: "UF2",
    priority: "alta",
    text:
      "¿Qué hace `JSON.parse` según el temario?",
    options: {
      A: "Convierte una cadena JSON a objeto JavaScript.",
      B: "Convierte un objeto a cadena JSON.",
      C: "Elimina propiedades undefined del objeto global.",
    },
    correct: "A",
    explanation:
      "parse: string JSON → objeto JS.",
  },
  {
    id: "UF2-027",
    uf: "UF2",
    priority: "alta",
    text:
      "El temario introduce módulos ES6 y dice que `import` sirve para…",
    options: {
      A: "Importar funcionalidad desde otros módulos (solo lo exportado).",
      B: "Cambiar estilos CSS del documento.",
      C: "Crear variables globales automáticamente.",
    },
    correct: "A",
    explanation:
      "import trae lo exportado desde otro módulo.",
  },
  {
    id: "UF2-028",
    uf: "UF2",
    priority: "alta",
    text:
      "`export` en módulos ES6 se usa para…",
    options: {
      A: "Marcar qué objetos del módulo serán accesibles desde fuera.",
      B: "Ejecutar el módulo en modo estricto automáticamente.",
      C: "Convertir HTML a JSON.",
    },
    correct: "A",
    explanation:
      "export define la API pública del módulo.",
  },
  {
    id: "UF2-029",
    uf: "UF2",
    priority: "media",
    text:
      "Si quieres importar *todo* lo exportado en un módulo con un objeto “namespace”, ¿qué sintaxis encaja con el temario?",
    options: {
      A: "import all from './modulo.js';",
      B: "import * as miLibreria from './miLibreria.js';",
      C: "require('modulo');",
    },
    correct: "B",
    explanation:
      "Sintaxis: `import * as X from '...'`.",
  },
  {
    id: "UF2-030",
    uf: "UF2",
    priority: "alta",
    text:
      "Para usar `import` en navegador (HTML), el temario indica que el `<script>` debe llevar:",
    options: {
      A: "attribute `type=\"module\"`.",
      B: "attribute `async=\"false\"`.",
      C: "attribute `lang=\"es6\"`.",
    },
    correct: "A",
    explanation:
      "Para módulos en HTML: `<script type=\"module\">`.",
  },
  {
    id: "UF2-031",
    uf: "UF2",
    priority: "media",
    text:
      "El temario dice que los módulos ES6 son relativamente recientes. ¿Qué consecuencia práctica menciona?",
    options: {
      A: "Todavía hay muchas librerías que usan sistemas no estándar (CommonJS, etc.).",
      B: "Por eso ya no se puede usar JavaScript en navegador.",
      C: "Por eso JSON deja de funcionar.",
    },
    correct: "A",
    explanation:
      "Hay librerías con otros sistemas no estándar, por antigüedad/compatibilidad.",
  },
  {
    id: "UF2-032",
    uf: "UF2",
    priority: "media",
    text:
      "Te piden evitar errores por tipado dinámico. ¿Qué ejemplo del temario refleja bien el problema?",
    options: {
      A: "Sumar con `+` un string y un number provoca concatenación inesperada.",
      B: "Usar `for` con `let` hace que el navegador se cuelgue siempre.",
      C: "Usar `JSON.parse` convierte números a CSS.",
    },
    correct: "A",
    explanation:
      "Ejemplo típico: prompt devuelve string, `+` concatena si hay string.",
  },
  {
    id: "UF2-033",
    uf: "UF2",
    priority: "media",
    text:
      "Operadores de asignación compuesta: `a += 5` equivale a…",
    options: {
      A: "`a = 5`.",
      B: "`a = a + 5`.",
      C: "`a == a + 5`.",
    },
    correct: "B",
    explanation:
      "Asignación compuesta: `a += 5` es `a = a + 5`.",
  },
  {
    id: "UF2-034",
    uf: "UF2",
    priority: "media",
    text:
      "El temario define `NaN` como…",
    options: {
      A: "Un valor numérico que significa 'not a number'.",
      B: "Una cadena vacía.",
      C: "Un booleano especial que representa null.",
    },
    correct: "A",
    explanation:
      "NaN: not a number (numérico especial).",
  },
  {
    id: "UF2-035",
    uf: "UF2",
    priority: "media",
    text:
      "El temario incluye `symbol` como primitivo. ¿Cuál descripción encaja mejor?",
    options: {
      A: "Tipo para crear identificadores únicos e inmutables, usados a menudo como claves.",
      B: "Tipo para guardar HTML dentro de CSS.",
      C: "Tipo para promesas asíncronas.",
    },
    correct: "A",
    explanation:
      "symbol: identificadores únicos e inmutables.",
  },
  {
    id: "UF2-036",
    uf: "UF2",
    priority: "media",
    text:
      "Si tienes `let edad = prompt(...)` y quieres sumar 10 correctamente, según temario lo más razonable es:",
    options: {
      A: "Hacer `edad + 10` siempre porque JS lo arregla.",
      B: "Convertir a número primero con `Number(edad)` o `parseInt` según el caso.",
      C: "Convertir a booleano para que true=1.",
    },
    correct: "B",
    explanation:
      "Convertir a número antes de sumar si `edad` es string.",
  },
  {
    id: "UF2-037",
    uf: "UF2",
    priority: "media",
    text:
      "Según temario, en modo estricto y sin reglas anteriores, `this` puede ser…",
    options: {
      A: "`window` siempre.",
      B: "Un número aleatorio.",
      C: "`undefined`.",
    },
    correct: "C",
    explanation:
      "Última regla: global o undefined en strict mode.",
  },
  {
    id: "UF2-038",
    uf: "UF2",
    priority: "media",
    text:
      "El temario menciona que un script puede ejecutarse en navegador y en servidor (NodeJS). ¿Qué implica esto sobre el entorno de ejecución?",
    options: {
      A: "Que JavaScript solo existe en navegador.",
      B: "Que JavaScript puede correr en ambos, pero APIs disponibles cambian según el entorno.",
      C: "Que NodeJS es un navegador sin interfaz.",
    },
    correct: "B",
    explanation:
      "JS corre en varios entornos; cambian APIs/objetos disponibles.",
  },
  {
    id: "UF2-039",
    uf: "UF2",
    priority: "media",
    text:
      "Si una variable está declarada con `let` dentro de `{ ... }`, el temario diría que su ámbito es:",
    options: {
      A: "De bloque: solo dentro de ese bloque.",
      B: "De función: visible en toda la función aunque esté en bloque.",
      C: "Global: visible en todo el programa siempre.",
    },
    correct: "A",
    explanation:
      "`let` tiene ámbito de bloque.",
  },
  {
    id: "UF2-040",
    uf: "UF2",
    priority: "media",
    text:
      "Palabras reservadas como `function`, `let`, `for`, `if`… según el temario:",
    options: {
      A: "Se pueden usar como nombre de variable si las pones en mayúsculas.",
      B: "No pueden usarse como nombre de variable.",
      C: "Solo se pueden usar en NodeJS, no en navegador.",
    },
    correct: "B",
    explanation:
      "Reservadas: no se usan como identificadores de variables.",
  },


  // =======================
// UF3 – HTML + DOM (40)
// =======================

{
  id: "UF3-001",
  uf: "UF3",
  text: "¿Qué representa el DOM en una página web?",
  options: {
    A: "Una copia en texto plano del archivo HTML",
    B: "Una representación en forma de árbol de los nodos del documento",
    C: "Un objeto exclusivo de JavaScript sin relación con HTML"
  },
  correct: "B"
},
{
  id: "UF3-002",
  uf: "UF3",
  text: "¿Cuándo se crea el DOM de una página?",
  options: {
    A: "Cuando se carga completamente el CSS",
    B: "Cuando el navegador parsea el HTML",
    C: "Solo cuando JavaScript lo solicita"
  },
  correct: "B"
},
{
  id: "UF3-003",
  uf: "UF3",
  text: "¿Qué método devuelve el PRIMER elemento que coincide con un selector CSS?",
  options: {
    A: "getElementsByClassName",
    B: "querySelector",
    C: "querySelectorAll"
  },
  correct: "B"
},
{
  id: "UF3-004",
  uf: "UF3",
  text: "¿Qué devuelve `querySelectorAll()`?",
  options: {
    A: "Un array real de elementos",
    B: "Un NodeList con todos los elementos que coinciden",
    C: "Un único elemento DOM"
  },
  correct: "B"
},
{
  id: "UF3-005",
  uf: "UF3",
  text: "¿Cuál es la diferencia clave entre NodeList y Array?",
  options: {
    A: "NodeList no puede recorrerse",
    B: "NodeList no tiene todos los métodos de Array",
    C: "Array solo existe en NodeJS"
  },
  correct: "B"
},
{
  id: "UF3-006",
  uf: "UF3",
  text: "¿Qué propiedad permite acceder al contenido textual de un nodo?",
  options: {
    A: "innerHTML",
    B: "textContent",
    C: "value"
  },
  correct: "B"
},
{
  id: "UF3-007",
  uf: "UF3",
  text: "¿Qué diferencia principal hay entre `innerHTML` y `textContent`?",
  options: {
    A: "innerHTML permite insertar HTML; textContent solo texto",
    B: "textContent ejecuta scripts; innerHTML no",
    C: "No hay diferencia práctica"
  },
  correct: "A"
},
{
  id: "UF3-008",
  uf: "UF3",
  text: "¿Qué evento se dispara cuando un usuario envía un formulario?",
  options: {
    A: "click",
    B: "submit",
    C: "change"
  },
  correct: "B"
},
{
  id: "UF3-009",
  uf: "UF3",
  text: "¿Para qué se usa `event.preventDefault()` en formularios?",
  options: {
    A: "Para evitar que el navegador recargue la página",
    B: "Para borrar los campos del formulario",
    C: "Para enviar los datos automáticamente"
  },
  correct: "A"
},
{
  id: "UF3-010",
  uf: "UF3",
  text: "¿Qué atributo HTML se usa para validar un patrón con expresiones regulares?",
  options: {
    A: "required",
    B: "pattern",
    C: "type"
  },
  correct: "B"
},

{
  id: "UF3-011",
  uf: "UF3",
  text: "¿Qué tipo de input HTML oculta los caracteres introducidos?",
  options: {
    A: "text",
    B: "password",
    C: "hidden"
  },
  correct: "B"
},
{
  id: "UF3-012",
  uf: "UF3",
  text: "¿Qué evento se dispara cuando cambia el valor de un input?",
  options: {
    A: "submit",
    B: "change",
    C: "keydown"
  },
  correct: "B"
},
{
  id: "UF3-013",
  uf: "UF3",
  text: "¿Qué método permite añadir un listener de eventos correctamente?",
  options: {
    A: "addEventListener",
    B: "onClick",
    C: "listenEvent"
  },
  correct: "A"
},
{
  id: "UF3-014",
  uf: "UF3",
  text: "¿Qué significa que un evento burbujee (event bubbling)?",
  options: {
    A: "Que se ejecuta solo en el elemento padre",
    B: "Que se propaga desde el elemento hijo hacia arriba",
    C: "Que se ejecuta antes de cargar el DOM"
  },
  correct: "B"
},
{
  id: "UF3-015",
  uf: "UF3",
  text: "¿Cómo se puede detener la propagación de un evento?",
  options: {
    A: "event.preventDefault()",
    B: "event.stopPropagation()",
    C: "return false siempre"
  },
  correct: "B"
},
{
  id: "UF3-016",
  uf: "UF3",
  text: "¿Qué API del navegador permite almacenar datos sin fecha de caducidad?",
  options: {
    A: "sessionStorage",
    B: "localStorage",
    C: "cookies"
  },
  correct: "B"
},
{
  id: "UF3-017",
  uf: "UF3",
  text: "¿Qué diferencia principal hay entre localStorage y sessionStorage?",
  options: {
    A: "localStorage se borra al cerrar el navegador",
    B: "sessionStorage dura solo mientras la pestaña esté abierta",
    C: "sessionStorage guarda más datos"
  },
  correct: "B"
},
{
  id: "UF3-018",
  uf: "UF3",
  text: "¿Qué tipo de datos almacenan localStorage y sessionStorage?",
  options: {
    A: "Cualquier tipo de objeto",
    B: "Solo strings",
    C: "Solo números"
  },
  correct: "B"
},
{
  id: "UF3-019",
  uf: "UF3",
  text: "Si quieres guardar un objeto en localStorage, ¿qué debes hacer?",
  options: {
    A: "Guardarlo directamente",
    B: "Convertirlo a JSON con stringify",
    C: "Usar sessionStorage obligatoriamente"
  },
  correct: "B"
},
{
  id: "UF3-020",
  uf: "UF3",
  text: "¿Qué método recupera datos de localStorage?",
  options: {
    A: "get",
    B: "getItem",
    C: "readItem"
  },
  correct: "B"
},

{
  id: "UF3-021",
  uf: "UF3",
  text: "¿Qué devuelve `document.getElementById()`?",
  options: {
    A: "Un NodeList",
    B: "Un único elemento o null",
    C: "Un array"
  },
  correct: "B"
},
{
  id: "UF3-022",
  uf: "UF3",
  text: "¿Qué método crea un nuevo elemento HTML desde JavaScript?",
  options: {
    A: "createNode",
    B: "createElement",
    C: "appendChild"
  },
  correct: "B"
},
{
  id: "UF3-023",
  uf: "UF3",
  text: "¿Qué hace `appendChild()`?",
  options: {
    A: "Reemplaza un nodo existente",
    B: "Añade un nodo como hijo",
    C: "Clona un nodo"
  },
  correct: "B"
},
{
  id: "UF3-024",
  uf: "UF3",
  text: "¿Qué propiedad se usa para acceder al valor de un input?",
  options: {
    A: "textContent",
    B: "innerHTML",
    C: "value"
  },
  correct: "C"
},
{
  id: "UF3-025",
  uf: "UF3",
  text: "¿Qué evento se usa para detectar pulsaciones de teclado?",
  options: {
    A: "keydown",
    B: "submit",
    C: "focus"
  },
  correct: "A"
},
{
  id: "UF3-026",
  uf: "UF3",
  text: "¿Qué significa que un formulario tenga validación HTML?",
  options: {
    A: "Que JavaScript no puede validarlo",
    B: "Que el navegador valida antes de enviar",
    C: "Que se envía automáticamente"
  },
  correct: "B"
},
{
  id: "UF3-027",
  uf: "UF3",
  text: "¿Qué atributo obliga a rellenar un campo?",
  options: {
    A: "pattern",
    B: "required",
    C: "checked"
  },
  correct: "B"
},
{
  id: "UF3-028",
  uf: "UF3",
  text: "¿Qué ventaja tiene validar también con JavaScript?",
  options: {
    A: "Es más rápido que HTML",
    B: "Permite validaciones más complejas",
    C: "Evita usar expresiones regulares"
  },
  correct: "B"
},
{
  id: "UF3-029",
  uf: "UF3",
  text: "¿Qué método elimina un elemento del DOM?",
  options: {
    A: "remove()",
    B: "delete()",
    C: "clear()"
  },
  correct: "A"
},
{
  id: "UF3-030",
  uf: "UF3",
  text: "¿Qué ocurre si accedes a un elemento que no existe en el DOM?",
  options: {
    A: "JavaScript lanza excepción automáticamente",
    B: "Se devuelve null",
    C: "Se crea el elemento"
  },
  correct: "B"
},

{
  id: "UF3-031",
  uf: "UF3",
  text: "¿Qué evento indica que el DOM está completamente cargado?",
  options: {
    A: "load",
    B: "DOMContentLoaded",
    C: "ready"
  },
  correct: "B"
},
{
  id: "UF3-032",
  uf: "UF3",
  text: "¿Qué diferencia hay entre `load` y `DOMContentLoaded`?",
  options: {
    A: "load se dispara antes",
    B: "DOMContentLoaded no espera a imágenes y recursos",
    C: "No hay diferencia"
  },
  correct: "B"
},
{
  id: "UF3-033",
  uf: "UF3",
  text: "¿Qué método permite comprobar si un input es válido según HTML?",
  options: {
    A: "isValid()",
    B: "checkValidity()",
    C: "validate()"
  },
  correct: "B"
},
{
  id: "UF3-034",
  uf: "UF3",
  text: "¿Qué ocurre si `checkValidity()` devuelve false?",
  options: {
    A: "El formulario se envía igual",
    B: "Hay algún campo inválido",
    C: "El navegador se bloquea"
  },
  correct: "B"
},
{
  id: "UF3-035",
  uf: "UF3",
  text: "¿Qué API permite acceder al historial del navegador?",
  options: {
    A: "window.history",
    B: "document.history",
    C: "navigator.history"
  },
  correct: "A"
},
{
  id: "UF3-036",
  uf: "UF3",
  text: "¿Qué método permite modificar una clase CSS desde JS?",
  options: {
    A: "style.add",
    B: "classList.add",
    C: "css.add"
  },
  correct: "B"
},
{
  id: "UF3-037",
  uf: "UF3",
  text: "¿Qué hace `classList.toggle()`?",
  options: {
    A: "Elimina siempre la clase",
    B: "Añade o elimina la clase según exista",
    C: "Clona la clase"
  },
  correct: "B"
},
{
  id: "UF3-038",
  uf: "UF3",
  text: "¿Qué API da información del navegador y sistema?",
  options: {
    A: "window.system",
    B: "navigator",
    C: "document.info"
  },
  correct: "B"
},
{
  id: "UF3-039",
  uf: "UF3",
  text: "¿Qué método permite seleccionar elementos por nombre de etiqueta?",
  options: {
    A: "getElementsByTagName",
    B: "getElementByName",
    C: "queryByTag"
  },
  correct: "A"
},
{
  id: "UF3-040",
  uf: "UF3",
  text: "¿Qué ocurre si modificas el DOM desde JavaScript?",
  options: {
    A: "Se actualiza automáticamente la página mostrada",
    B: "Hay que recargar la página",
    C: "Solo afecta al servidor"
  },
  correct: "A"
},

  // =======================
// UF4 – Asincronía (40)
// =======================

{
  id: "UF4-001",
  uf: "UF4",
  text: "¿Qué problema resuelve la programación asíncrona?",
  options: {
    A: "Que JavaScript sea multiproceso",
    B: "Evitar bloquear la ejecución mientras se espera una tarea",
    C: "Eliminar el uso de callbacks"
  },
  correct: "B"
},
{
  id: "UF4-002",
  uf: "UF4",
  text: "JavaScript es un lenguaje…",
  options: {
    A: "Multihilo por defecto",
    B: "Monohilo con modelo asíncrono",
    C: "Solo síncrono"
  },
  correct: "B"
},
{
  id: "UF4-003",
  uf: "UF4",
  text: "¿Qué ejemplo es típicamente asíncrono?",
  options: {
    A: "Un bucle for",
    B: "Una petición HTTP",
    C: "Una suma de números"
  },
  correct: "B"
},
{
  id: "UF4-004",
  uf: "UF4",
  text: "¿Qué mecanismo fue el primero en usarse para asincronía en JS?",
  options: {
    A: "Promesas",
    B: "Callbacks",
    C: "async/await"
  },
  correct: "B"
},
{
  id: "UF4-005",
  uf: "UF4",
  text: "¿Qué problema generan muchos callbacks anidados?",
  options: {
    A: "Callback hell",
    B: "Deadlock",
    C: "Race condition"
  },
  correct: "A"
},
{
  id: "UF4-006",
  uf: "UF4",
  text: "¿Qué objeto introducen las promesas?",
  options: {
    A: "Promise",
    B: "AsyncObject",
    C: "Task"
  },
  correct: "A"
},
{
  id: "UF4-007",
  uf: "UF4",
  text: "¿Qué estados puede tener una promesa?",
  options: {
    A: "waiting, running, finished",
    B: "pending, fulfilled, rejected",
    C: "start, success, error"
  },
  correct: "B"
},
{
  id: "UF4-008",
  uf: "UF4",
  text: "¿Qué método se ejecuta cuando una promesa se resuelve correctamente?",
  options: {
    A: "catch",
    B: "then",
    C: "finally"
  },
  correct: "B"
},
{
  id: "UF4-009",
  uf: "UF4",
  text: "¿Qué método captura errores en promesas?",
  options: {
    A: "error",
    B: "catch",
    C: "fail"
  },
  correct: "B"
},
{
  id: "UF4-010",
  uf: "UF4",
  text: "¿Qué ventaja principal aportan las promesas frente a callbacks?",
  options: {
    A: "Son más rápidas",
    B: "Mejoran la legibilidad y el encadenamiento",
    C: "Eliminan la asincronía"
  },
  correct: "B"
},

{
  id: "UF4-011",
  uf: "UF4",
  text: "¿Qué palabra clave permite escribir código asíncrono con sintaxis síncrona?",
  options: {
    A: "await",
    B: "yield",
    C: "defer"
  },
  correct: "A"
},
{
  id: "UF4-012",
  uf: "UF4",
  text: "¿Dónde puede usarse `await`?",
  options: {
    A: "En cualquier función",
    B: "Solo dentro de funciones async",
    C: "Solo en el scope global"
  },
  correct: "B"
},
{
  id: "UF4-013",
  uf: "UF4",
  text: "¿Qué devuelve siempre una función async?",
  options: {
    A: "El valor directamente",
    B: "Una promesa",
    C: "Un callback"
  },
  correct: "B"
},
{
  id: "UF4-014",
  uf: "UF4",
  text: "¿Qué ocurre si una promesa rechaza dentro de async/await?",
  options: {
    A: "Se ignora",
    B: "Lanza una excepción que puede capturarse con try/catch",
    C: "Bloquea el programa"
  },
  correct: "B"
},
{
  id: "UF4-015",
  uf: "UF4",
  text: "¿Qué API moderna se usa para peticiones HTTP?",
  options: {
    A: "XMLHttpRequest",
    B: "fetch",
    C: "axios global"
  },
  correct: "B"
},
{
  id: "UF4-016",
  uf: "UF4",
  text: "¿Qué devuelve `fetch()`?",
  options: {
    A: "Los datos directamente",
    B: "Una promesa",
    C: "Un objeto JSON"
  },
  correct: "B"
},
{
  id: "UF4-017",
  uf: "UF4",
  text: "¿Cómo se obtiene el JSON de una respuesta fetch?",
  options: {
    A: "response.data",
    B: "response.json()",
    C: "JSON.parse(response)"
  },
  correct: "B"
},
{
  id: "UF4-018",
  uf: "UF4",
  text: "¿Qué ocurre si una promesa se rechaza y no se captura?",
  options: {
    A: "Nada",
    B: "Error no controlado",
    C: "Se convierte en fulfilled"
  },
  correct: "B"
},
{
  id: "UF4-019",
  uf: "UF4",
  text: "¿Qué método se ejecuta siempre, haya error o no?",
  options: {
    A: "then",
    B: "catch",
    C: "finally"
  },
  correct: "C"
},
{
  id: "UF4-020",
  uf: "UF4",
  text: "¿Qué problema soluciona async/await respecto a promesas?",
  options: {
    A: "Evita usar JSON",
    B: "Hace el código más legible y secuencial",
    C: "Elimina errores"
  },
  correct: "B"
},

{
  id: "UF4-021",
  uf: "UF4",
  text: "¿Qué hace Promise.all()?",
  options: {
    A: "Resuelve la primera promesa que termine",
    B: "Espera a que todas se resuelvan o una falle",
    C: "Ejecuta promesas en orden"
  },
  correct: "B"
},
{
  id: "UF4-022",
  uf: "UF4",
  text: "¿Qué ocurre si una promesa falla dentro de Promise.all()?",
  options: {
    A: "Las demás se ignoran y se rechaza",
    B: "Se resuelven igualmente",
    C: "Se convierte en null"
  },
  correct: "A"
},
{
  id: "UF4-023",
  uf: "UF4",
  text: "¿Qué hace Promise.race()?",
  options: {
    A: "Espera a todas",
    B: "Devuelve la primera que se resuelva o rechace",
    C: "Ejecuta en serie"
  },
  correct: "B"
},
{
  id: "UF4-024",
  uf: "UF4",
  text: "¿Qué método crea una promesa resuelta?",
  options: {
    A: "Promise.resolve()",
    B: "Promise.done()",
    C: "Promise.finish()"
  },
  correct: "A"
},
{
  id: "UF4-025",
  uf: "UF4",
  text: "¿Qué método crea una promesa rechazada?",
  options: {
    A: "Promise.reject()",
    B: "Promise.error()",
    C: "Promise.fail()"
  },
  correct: "A"
},
{
  id: "UF4-026",
  uf: "UF4",
  text: "¿Qué estructura se usa para capturar errores con async/await?",
  options: {
    A: "if/else",
    B: "try/catch",
    C: "switch"
  },
  correct: "B"
},
{
  id: "UF4-027",
  uf: "UF4",
  text: "¿Qué temporizador ejecuta una función UNA sola vez?",
  options: {
    A: "setInterval",
    B: "setTimeout",
    C: "requestAnimationFrame"
  },
  correct: "B"
},
{
  id: "UF4-028",
  uf: "UF4",
  text: "¿Qué temporizador ejecuta una función repetidamente?",
  options: {
    A: "setTimeout",
    B: "setInterval",
    C: "clearInterval"
  },
  correct: "B"
},
{
  id: "UF4-029",
  uf: "UF4",
  text: "¿Cómo se detiene un setInterval?",
  options: {
    A: "stopInterval",
    B: "clearInterval",
    C: "removeInterval"
  },
  correct: "B"
},
{
  id: "UF4-030",
  uf: "UF4",
  text: "¿Qué función cancela un setTimeout?",
  options: {
    A: "clearTimeout",
    B: "stopTimeout",
    C: "cancelTimeout"
  },
  correct: "A"
},

{
  id: "UF4-031",
  uf: "UF4",
  text: "¿Qué es el event loop?",
  options: {
    A: "Un bucle infinito que bloquea JS",
    B: "El mecanismo que gestiona tareas asíncronas",
    C: "Un hilo adicional"
  },
  correct: "B"
},
{
  id: "UF4-032",
  uf: "UF4",
  text: "¿Dónde se colocan las tareas asíncronas pendientes?",
  options: {
    A: "Call Stack",
    B: "Task Queue / Microtask Queue",
    C: "Heap"
  },
  correct: "B"
},
{
  id: "UF4-033",
  uf: "UF4",
  text: "¿Qué tiene prioridad: microtareas o tareas?",
  options: {
    A: "Tareas",
    B: "Microtareas",
    C: "Da igual"
  },
  correct: "B"
},
{
  id: "UF4-034",
  uf: "UF4",
  text: "¿Qué ejemplo genera microtareas?",
  options: {
    A: "setTimeout",
    B: "then de una promesa",
    C: "setInterval"
  },
  correct: "B"
},
{
  id: "UF4-035",
  uf: "UF4",
  text: "¿Qué ejemplo genera tareas (macrotasks)?",
  options: {
    A: "Promise.then",
    B: "async/await",
    C: "setTimeout"
  },
  correct: "C"
},
{
  id: "UF4-036",
  uf: "UF4",
  text: "¿Por qué JS puede ser asíncrono siendo monohilo?",
  options: {
    A: "Porque crea hilos ocultos",
    B: "Por el event loop y las colas",
    C: "Porque el navegador ejecuta JS dos veces"
  },
  correct: "B"
},
{
  id: "UF4-037",
  uf: "UF4",
  text: "¿Qué ocurre si el call stack está ocupado?",
  options: {
    A: "Las tareas asíncronas esperan",
    B: "Se ejecutan igual",
    C: "Se eliminan"
  },
  correct: "A"
},
{
  id: "UF4-038",
  uf: "UF4",
  text: "¿Qué API se usa para animaciones sincronizadas con el repintado?",
  options: {
    A: "setInterval",
    B: "requestAnimationFrame",
    C: "setTimeout"
  },
  correct: "B"
},
{
  id: "UF4-039",
  uf: "UF4",
  text: "¿Qué problema aparece si no controlas bien la asincronía?",
  options: {
    A: "Condiciones de carrera",
    B: "Errores de sintaxis",
    C: "Errores de CSS"
  },
  correct: "A"
},
{
  id: "UF4-040",
  uf: "UF4",
  text: "¿Cuál es la forma recomendada hoy para manejar asincronía?",
  options: {
    A: "Callbacks anidados",
    B: "Promesas con async/await",
    C: "setTimeout siempre"
  },
  correct: "B"
},
// =======================
// UF5 – Frameworks JS (40)
// =======================

{
  id: "UF5-001",
  uf: "UF5",
  text: "En proyectos pequeños puedes usar librerías con <script> y un CDN, pero en proyectos grandes el temario recomienda herramientas porque…",
  options: {
    A: "Los navegadores no permiten usar <script> en proyectos grandes",
    B: "Hay muchas dependencias y necesitas instalación/gestión/compilación automatizada",
    C: "CDN solo funciona en redes privadas"
  },
  correct: "B"
},
{
  id: "UF5-002",
  uf: "UF5",
  text: "Según el temario, ¿qué problema clásico tiene cargar librerías antiguas con <script> en global?",
  options: {
    A: "Que las librerías nunca se cargan en producción",
    B: "Que el orden de carga puede romper dependencias y genera “magia” global",
    C: "Que <script> bloquea el CSS para siempre"
  },
  correct: "B"
},
{
  id: "UF5-003",
  uf: "UF5",
  text: "¿Qué herramienta se define como el gestor de paquetes de NodeJS?",
  options: {
    A: "NPM",
    B: "Webpack",
    C: "Angular"
  },
  correct: "A"
},
{
  id: "UF5-004",
  uf: "UF5",
  text: "Yarn, según el temario, es…",
  options: {
    A: "Un empaquetador como Webpack",
    B: "Un framework para SPAs",
    C: "Un gestor de paquetes alternativo a NPM"
  },
  correct: "C"
},
{
  id: "UF5-005",
  uf: "UF5",
  text: "Bower se menciona como…",
  options: {
    A: "Gestor front-end antiguo hoy abandonado (se propone Yarn + Webpack)",
    B: "Un compilador de TypeScript obligatorio",
    C: "La alternativa moderna recomendada a Webpack"
  },
  correct: "A"
},
{
  id: "UF5-006",
  uf: "UF5",
  text: "¿Qué hace npx según el temario?",
  options: {
    A: "Crea un servidor web en el navegador",
    B: "Ejecuta herramientas NodeJS sin instalarlas globalmente si no hace falta",
    C: "Convierte CSS en JavaScript"
  },
  correct: "B"
},
{
  id: "UF5-007",
  uf: "UF5",
  text: "¿Qué categoría del temario agrupa herramientas como Webpack/Browserify/RequireJS?",
  options: {
    A: "Empaquetado",
    B: "Control de versiones",
    C: "Testing unitario"
  },
  correct: "A"
},
{
  id: "UF5-008",
  uf: "UF5",
  text: "¿Qué función principal cumple Webpack según el temario?",
  options: {
    A: "Detectar dependencias y generar una app compatible (HTML/JS/CSS) para navegador",
    B: "Sustituir al navegador por NodeJS en producción",
    C: "Hacer únicamente minificación de imágenes"
  },
  correct: "A"
},
{
  id: "UF5-009",
  uf: "UF5",
  text: "El temario dice que Webpack permite trabajar con tecnologías no compatibles directamente con navegador como…",
  options: {
    A: "TypeScript o CSS dinámico (SASS/LESS)",
    B: "HTML y CSS estándar",
    C: "Solo JSON"
  },
  correct: "A"
},
{
  id: "UF5-010",
  uf: "UF5",
  text: "¿Qué se instala en un proyecto básico Webpack como dependencia de desarrollo?",
  options: {
    A: "webpack y webpack-cli con --save-dev",
    B: "react y react-dom con --save-prod",
    C: "vue-router con -g"
  },
  correct: "A"
},

{
  id: "UF5-011",
  uf: "UF5",
  text: "En la estructura por defecto del proyecto Webpack del temario, el JS principal se coloca en…",
  options: {
    A: "src/index.js",
    B: "public/app.js",
    C: "scripts/main.ts"
  },
  correct: "A"
},
{
  id: "UF5-012",
  uf: "UF5",
  text: "¿Qué es un framework JS según el enfoque del temario?",
  options: {
    A: "Una librería pequeña para una función concreta",
    B: "Un conjunto de herramientas/estructura para construir aplicaciones (normalmente SPA)",
    C: "Un servidor de bases de datos para navegador"
  },
  correct: "B"
},
{
  id: "UF5-013",
  uf: "UF5",
  text: "Angular se presenta como…",
  options: {
    A: "Un framework de Google con TypeScript como lenguaje principal",
    B: "Una librería de estilos",
    C: "Un empaquetador equivalente a NPM"
  },
  correct: "A"
},
{
  id: "UF5-014",
  uf: "UF5",
  text: "¿Para qué sirve Angular CLI en el temario?",
  options: {
    A: "Para crear proyectos, servir, construir y automatizar tareas del proyecto Angular",
    B: "Para escribir CSS en tiempo real",
    C: "Para reemplazar al navegador"
  },
  correct: "A"
},
{
  id: "UF5-015",
  uf: "UF5",
  text: "En Angular, ¿qué pieza central se usa para construir la interfaz según el temario?",
  options: {
    A: "Módulos de base de datos",
    B: "Componentes (component-based)",
    C: "Etiquetas <script> con CDN"
  },
  correct: "B"
},
{
  id: "UF5-016",
  uf: "UF5",
  text: "Las plantillas y directivas en Angular se usan para…",
  options: {
    A: "Definir la vista y aplicar lógica declarativa (condicionales, bucles, bindings) en HTML",
    B: "Escribir solo CSS sin HTML",
    C: "Convertir JSON en XML automáticamente"
  },
  correct: "A"
},
{
  id: "UF5-017",
  uf: "UF5",
  text: "¿Qué significa data binding (enlace de datos) en el contexto del temario?",
  options: {
    A: "Copiar ficheros al servidor con FTP",
    B: "Vincular datos del componente con la plantilla para que la UI se actualice",
    C: "Encriptar variables antes de mostrarlas"
  },
  correct: "B"
},
{
  id: "UF5-018",
  uf: "UF5",
  text: "Enrutamiento en un framework SPA sirve para…",
  options: {
    A: "Cambiar de “secciones” sin recargar la página completa",
    B: "Borrar cookies del navegador",
    C: "Minificar HTML al construir"
  },
  correct: "A"
},
{
  id: "UF5-019",
  uf: "UF5",
  text: "Peticiones HTTP en Angular/React (según temario) suelen usarse para…",
  options: {
    A: "Acceder a APIs para obtener/enviar datos",
    B: "Modificar el DOM sin JS",
    C: "Ejecutar SQL en el cliente"
  },
  correct: "A"
},
{
  id: "UF5-020",
  uf: "UF5",
  text: "React se presenta como…",
  options: {
    A: "Un framework/librería basada en componentes (Facebook/Meta) para construir UI",
    B: "Un empaquetador como Webpack",
    C: "Un sistema de autenticación"
  },
  correct: "A"
},

{
  id: "UF5-021",
  uf: "UF5",
  text: "¿Qué es JSX según el temario?",
  options: {
    A: "Una sintaxis que mezcla JS y una notación similar a HTML para describir UI",
    B: "Un tipo de CSS dinámico de React",
    C: "Un formato de intercambio de datos como JSON"
  },
  correct: "A"
},
{
  id: "UF5-022",
  uf: "UF5",
  text: "En React, el estado (state) se usa para…",
  options: {
    A: "Guardar datos que cambian y hacen que el componente se re-renderice",
    B: "Definir rutas del servidor",
    C: "Instalar dependencias con NPM"
  },
  correct: "A"
},
{
  id: "UF5-023",
  uf: "UF5",
  text: "El renderizado condicional en React sirve para…",
  options: {
    A: "Mostrar u ocultar partes de la UI según condiciones",
    B: "Cambiar el navegador del usuario",
    C: "Convertir promesas en callbacks"
  },
  correct: "A"
},
{
  id: "UF5-024",
  uf: "UF5",
  text: "Listas en React normalmente implican…",
  options: {
    A: "Generar elementos a partir de arrays y usar una key estable",
    B: "Usar siempre innerHTML por rendimiento",
    C: "Solo se pueden hacer con for(;;) y sin arrays"
  },
  correct: "A"
},
{
  id: "UF5-025",
  uf: "UF5",
  text: "Formularios en React (según temario) suelen manejarse…",
  options: {
    A: "Con estado y eventos para controlar inputs",
    B: "Solo con atributos HTML sin JS",
    C: "Con SQL incrustado en JSX"
  },
  correct: "A"
},
{
  id: "UF5-026",
  uf: "UF5",
  text: "¿Qué diferencia conceptual suele señalar el temario entre framework y librería?",
  options: {
    A: "Un framework estructura el proyecto y aporta muchas piezas; una librería suele ser más concreta",
    B: "No hay diferencia; son la misma cosa siempre",
    C: "Una librería solo funciona en servidor, un framework solo en cliente"
  },
  correct: "A"
},
{
  id: "UF5-027",
  uf: "UF5",
  text: "¿Qué describe mejor una herramienta de automatización tipo Grunt/Gulp del temario?",
  options: {
    A: "Automatizan tareas repetitivas (minificar, test, empaquetar)",
    B: "Sirven para escribir HTML más rápido",
    C: "Sustituyen a Git"
  },
  correct: "A"
},
{
  id: "UF5-028",
  uf: "UF5",
  text: "Según el temario, Gulp se diferencia de Grunt principalmente porque…",
  options: {
    A: "Gulp usa código (JS) y Grunt usa ficheros de configuración",
    B: "Grunt es más moderno que Webpack",
    C: "Gulp solo funciona con Angular"
  },
  correct: "A"
},
{
  id: "UF5-029",
  uf: "UF5",
  text: "¿Por qué Webpack desplazó a herramientas como Bower/Grunt/Gulp en muchos casos?",
  options: {
    A: "Porque integra empaquetado y automatización en un flujo más completo",
    B: "Porque elimina la necesidad de JavaScript",
    C: "Porque solo sirve para CSS"
  },
  correct: "A"
},
{
  id: "UF5-030",
  uf: "UF5",
  text: "Cuando el temario dice que Webpack detecta dependencias, se refiere a…",
  options: {
    A: "Que analiza imports/requires y construye el bundle con lo necesario",
    B: "Que descarga imágenes por su cuenta siempre",
    C: "Que ejecuta el servidor de BD"
  },
  correct: "A"
},

{
  id: "UF5-031",
  uf: "UF5",
  text: "En un proyecto Webpack, ¿qué fichero define dependencias y scripts del proyecto NodeJS?",
  options: {
    A: "package.json",
    B: "index.html",
    C: "README.md"
  },
  correct: "A"
},
{
  id: "UF5-032",
  uf: "UF5",
  text: "¿Qué significa que una dependencia se instale como --save-dev?",
  options: {
    A: "Que es necesaria solo para desarrollo/compilación y no para runtime final",
    B: "Que se instala en el navegador del usuario final",
    C: "Que se convierte en CSS automáticamente"
  },
  correct: "A"
},
{
  id: "UF5-033",
  uf: "UF5",
  text: "Según el temario, ¿por qué no se estudia Webpack en profundidad?",
  options: {
    A: "Porque es muy simple",
    B: "Porque es complejo y normalmente lo configuran herramientas del framework",
    C: "Porque ya no se usa en la industria"
  },
  correct: "B"
},
{
  id: "UF5-034",
  uf: "UF5",
  text: "TypeScript en el temario de frameworks se introduce principalmente para…",
  options: {
    A: "Explicar por qué Angular lo usa como base y cómo añade tipado",
    B: "Sustituir a HTML",
    C: "Evitar usar módulos"
  },
  correct: "A"
},
{
  id: "UF5-035",
  uf: "UF5",
  text: "Comunicación entre componentes (Angular/React) suele referirse a…",
  options: {
    A: "Pasar datos/props y emitir eventos/callbacks según arquitectura",
    B: "Conectar componentes con cables físicos",
    C: "Compartir el mismo id en HTML"
  },
  correct: "A"
},
{
  id: "UF5-036",
  uf: "UF5",
  text: "El temario menciona que Angular/React/Vue se usan mucho para…",
  options: {
    A: "Aplicaciones tipo SPA en entorno cliente",
    B: "Drivers del sistema operativo",
    C: "Bases de datos embebidas"
  },
  correct: "A"
},
{
  id: "UF5-037",
  uf: "UF5",
  text: "¿Qué describe mejor 'servidor de desarrollo' en un flujo de frameworks?",
  options: {
    A: "Un servidor local para probar la app sin construir manualmente cada vez",
    B: "Un servidor que reemplaza a GitHub",
    C: "Un servicio que solo sirve imágenes"
  },
  correct: "A"
},
{
  id: "UF5-038",
  uf: "UF5",
  text: "El empaquetado genera…",
  options: {
    A: "Archivos estándar listos para producción (HTML/JS/CSS)",
    B: "Solo documentación en PDF",
    C: "Solo bases de datos"
  },
  correct: "A"
},
{
  id: "UF5-039",
  uf: "UF5",
  text: "¿Cuál es una razón para usar módulos (ES6/CommonJS) en vez de globales?",
  options: {
    A: "Evitar colisiones y depender del orden de <script>",
    B: "Hacer el CSS más rápido",
    C: "Eliminar la necesidad de HTML"
  },
  correct: "A"
},
{
  id: "UF5-040",
  uf: "UF5",
  text: "Según el temario, un proyecto Webpack es un proyecto…",
  options: {
    A: "NodeJS (usa npm/package.json)",
    B: "Exclusivo del navegador sin Node",
    C: "De base de datos"
  },
  correct: "A"
},

// =======================
// UF6 – VueJS (40)
// =======================

{
  id: "UF6-001",
  uf: "UF6",
  text: "Vue se define en el temario como…",
  options: {
    A: "Un framework JavaScript para crear aplicaciones SPA en entorno cliente",
    B: "Un lenguaje de marcado como HTML",
    C: "Un gestor de paquetes como NPM"
  },
  correct: "A"
},
{
  id: "UF6-002",
  uf: "UF6",
  text: "Una ventaja que el temario destaca de Vue frente a Angular es que…",
  options: {
    A: "Vue obliga a usar TypeScript siempre",
    B: "Vue permite usar HTML/CSS/JS sin imponer TypeScript",
    C: "Vue no usa componentes"
  },
  correct: "B"
},
{
  id: "UF6-003",
  uf: "UF6",
  text: "Según el temario, en 2022 la versión referenciada es…",
  options: {
    A: "Vue 1",
    B: "Vue 2",
    C: "Vue 3"
  },
  correct: "C"
},
{
  id: "UF6-004",
  uf: "UF6",
  text: "Para usar Vue “como librería” en un HTML simple, el temario muestra que se carga con…",
  options: {
    A: "<script src=\"https://unpkg.com/vue@3\"></script>",
    B: "<link rel=\"vue\" href=\"vue.css\">",
    C: "import Vue from 'vue' sin type=\"module\""
  },
  correct: "A"
},
{
  id: "UF6-005",
  uf: "UF6",
  text: "¿Qué hace `createApp(...)` en Vue según el temario?",
  options: {
    A: "Crea la aplicación Vue a partir de un objeto de opciones",
    B: "Crea automáticamente rutas y servidor",
    C: "Compila CSS en tiempo real"
  },
  correct: "A"
},
{
  id: "UF6-006",
  uf: "UF6",
  text: "¿Qué hace `app.mount('#app')`?",
  options: {
    A: "Convierte #app en contenedor raíz donde se aplica la plantilla/reactividad",
    B: "Descarga Vue desde NPM",
    C: "Crea un Service Worker"
  },
  correct: "A"
},
{
  id: "UF6-007",
  uf: "UF6",
  text: "La interpolación `{{ }}` en Vue sirve para…",
  options: {
    A: "Ejecutar bucles completos dentro del HTML",
    B: "Insertar valores/expresiones en modo texto en la plantilla",
    C: "Insertar HTML sin escapado por defecto"
  },
  correct: "B"
},
{
  id: "UF6-008",
  uf: "UF6",
  text: "El temario recalca que la interpolación…",
  options: {
    A: "Solo funciona en texto; para HTML se usan directivas (p.ej. v-html)",
    B: "Siempre interpreta HTML y scripts",
    C: "Solo funciona con números"
  },
  correct: "A"
},
{
  id: "UF6-009",
  uf: "UF6",
  text: "¿Qué es una directiva en Vue según el temario?",
  options: {
    A: "Un atributo especial interpretado por Vue (v-...)",
    B: "Un tipo de variable global",
    C: "Un fichero de configuración de Webpack"
  },
  correct: "A"
},
{
  id: "UF6-010",
  uf: "UF6",
  text: "¿Qué hace `v-bind:atributo` o su atajo `:atributo`?",
  options: {
    A: "Permite enlazar un atributo HTML a una expresión/estado de la app",
    B: "Elimina el atributo del DOM siempre",
    C: "Convierte el atributo en CSS"
  },
  correct: "A"
},

{
  id: "UF6-011",
  uf: "UF6",
  text: "Si olvidas poner `:` en un atributo enlazado (ej. `required=\"requerido\"`), el temario advierte que…",
  options: {
    A: "Vue lo arregla automáticamente",
    B: "Se interpreta como texto literal, no como expresión JS",
    C: "Se convierte en un error de compilación siempre"
  },
  correct: "B"
},
{
  id: "UF6-012",
  uf: "UF6",
  text: "El temario indica que las expresiones en plantillas Vue…",
  options: {
    A: "Pueden ser multilínea y con bucles for",
    B: "Solo pueden ser de una línea; sin asignaciones ni estructuras complejas",
    C: "Deben ser siempre JSON válido"
  },
  correct: "B"
},
{
  id: "UF6-013",
  uf: "UF6",
  text: "La reactividad en Vue significa que…",
  options: {
    A: "Cambios en el estado actualizan automáticamente las partes afectadas de la vista",
    B: "El HTML se actualiza solo si recargas la página",
    C: "Vue no permite cambios en variables"
  },
  correct: "A"
},
{
  id: "UF6-014",
  uf: "UF6",
  text: "Según el temario, las variables de estado se definen en Vue dentro de…",
  options: {
    A: "data() que devuelve un objeto",
    B: "style() que devuelve CSS",
    C: "mount() que devuelve HTML"
  },
  correct: "A"
},
{
  id: "UF6-015",
  uf: "UF6",
  text: "El temario insiste: es importante definir/inicializar todas las variables de estado porque…",
  options: {
    A: "Si no, Vue no puede rastrear bien su reactividad",
    B: "Si no, no se puede usar HTML",
    C: "Si no, el navegador bloquea el DOM"
  },
  correct: "A"
},
{
  id: "UF6-016",
  uf: "UF6",
  text: "¿Qué describe mejor Options API en Vue?",
  options: {
    A: "Define la lógica como un objeto de opciones (data, methods, computed, …)",
    B: "Define la lógica solo como funciones importadas (siempre)",
    C: "Obliga a usar TypeScript"
  },
  correct: "A"
},
{
  id: "UF6-017",
  uf: "UF6",
  text: "¿Qué describe mejor Composition API en Vue (según el temario)?",
  options: {
    A: "Define la lógica como una lista de funciones importadas",
    B: "Solo sirve para CSS",
    C: "Es exclusiva de Vue 1"
  },
  correct: "A"
},
{
  id: "UF6-018",
  uf: "UF6",
  text: "¿Qué directiva se asocia típicamente a “mostrar HTML” desde una variable?",
  options: {
    A: "v-html",
    B: "v-text",
    C: "v-json"
  },
  correct: "A"
},
{
  id: "UF6-019",
  uf: "UF6",
  text: "¿Qué significa que un proyecto use componentes de un solo archivo (.vue)?",
  options: {
    A: "Que plantilla, estilos y lógica viven juntos en un archivo y requieren compilación",
    B: "Que no se puede usar CSS",
    C: "Que no se puede reutilizar nada"
  },
  correct: "A"
},
{
  id: "UF6-020",
  uf: "UF6",
  text: "El temario menciona encapsulación en componentes Vue. Esto implica que…",
  options: {
    A: "Estilos/código del componente no afectan al resto (aislamiento)",
    B: "Todos los componentes comparten el mismo CSS global siempre",
    C: "Los componentes solo funcionan en NodeJS"
  },
  correct: "A"
},

{
  id: "UF6-021",
  uf: "UF6",
  text: "¿Qué suele usarse en Vue para enlazar datos de un input con el estado?",
  options: {
    A: "v-model",
    B: "v-bind:class",
    C: "v-html"
  },
  correct: "A"
},
{
  id: "UF6-022",
  uf: "UF6",
  text: "Renderizado condicional en Vue suele representarse con…",
  options: {
    A: "v-if / v-else",
    B: "v-for",
    C: "v-key"
  },
  correct: "A"
},
{
  id: "UF6-023",
  uf: "UF6",
  text: "Renderizado de listas en Vue suele representarse con…",
  options: {
    A: "v-for",
    B: "v-if",
    C: "v-html"
  },
  correct: "A"
},
{
  id: "UF6-024",
  uf: "UF6",
  text: "Manejo de eventos en Vue normalmente se hace con…",
  options: {
    A: "v-on:evento o su atajo @evento",
    B: "v-style",
    C: "v-route"
  },
  correct: "A"
},
{
  id: "UF6-025",
  uf: "UF6",
  text: "El temario incluye propiedades computadas (computed). ¿Para qué se usan?",
  options: {
    A: "Para valores derivados del estado que se recalculan cuando cambia la dependencia",
    B: "Para ejecutar peticiones HTTP automáticamente",
    C: "Para crear componentes sin plantilla"
  },
  correct: "A"
},
{
  id: "UF6-026",
  uf: "UF6",
  text: "¿Qué ventaja aporta computed frente a calcular en plantilla repetidamente?",
  options: {
    A: "Evita recomputaciones innecesarias y mantiene la lógica organizada",
    B: "Hace que Vue deje de ser reactivo",
    C: "Convierte el estado en localStorage"
  },
  correct: "A"
},
{
  id: "UF6-027",
  uf: "UF6",
  text: "En componentes Vue, props se usan para…",
  options: {
    A: "Pasar datos desde el padre al hijo",
    B: "Pasar eventos del hijo al padre automáticamente",
    C: "Guardar cookies del navegador"
  },
  correct: "A"
},
{
  id: "UF6-028",
  uf: "UF6",
  text: "Eventos personalizados en componentes Vue se usan para…",
  options: {
    A: "Comunicar del hijo al padre mediante emisión de eventos",
    B: "Cambiar la versión de Vue",
    C: "Encriptar props"
  },
  correct: "A"
},
{
  id: "UF6-029",
  uf: "UF6",
  text: "Slots en Vue sirven para…",
  options: {
    A: "Insertar contenido desde el padre dentro del componente (contenido proyectado)",
    B: "Crear rutas automáticamente",
    C: "Sustituir v-model"
  },
  correct: "A"
},
{
  id: "UF6-030",
  uf: "UF6",
  text: "Transiciones en Vue (según temario) se usan para…",
  options: {
    A: "Animar cambios de aparición/desaparición o cambios de estado en la UI",
    B: "Convertir JSON a XML",
    C: "Compilar TypeScript en el navegador"
  },
  correct: "A"
},

{
  id: "UF6-031",
  uf: "UF6",
  text: "Para SPA con Vue, la gestión de rutas se realiza con…",
  options: {
    A: "vue-router",
    B: "vue-fetch",
    C: "vue-dom"
  },
  correct: "A"
},
{
  id: "UF6-032",
  uf: "UF6",
  text: "Gestión de estado en una SPA (según temario) se refiere a…",
  options: {
    A: "Centralizar/organizar datos compartidos entre componentes",
    B: "Cambiar el estado del servidor web",
    C: "Guardar solo CSS en memoria"
  },
  correct: "A"
},
{
  id: "UF6-033",
  uf: "UF6",
  text: "Peticiones HTTP en Vue (temario) se usan para…",
  options: {
    A: "Trabajar con APIs de servidor (obtener/enviar datos)",
    B: "Modificar el DOM sin JS",
    C: "Evitar usar componentes"
  },
  correct: "A"
},
{
  id: "UF6-034",
  uf: "UF6",
  text: "SSR (Server-Side Rendering) significa…",
  options: {
    A: "Renderizar la app del lado del servidor para enviar HTML inicial",
    B: "Guardar el estado solo en sessionStorage",
    C: "Ejecutar Vue únicamente en NodeJS sin navegador"
  },
  correct: "A"
},
{
  id: "UF6-035",
  uf: "UF6",
  text: "¿Qué motivación típica tiene SSR en una SPA?",
  options: {
    A: "Mejorar primer render/SEO en algunos escenarios",
    B: "Eliminar CSS completamente",
    C: "Evitar usar rutas"
  },
  correct: "A"
},
{
  id: "UF6-036",
  uf: "UF6",
  text: "PWA (Progressive Web App) se relaciona con…",
  options: {
    A: "Apps web con características tipo app (offline, instalación, etc.)",
    B: "Un formato de base de datos de Vue",
    C: "Un nuevo tipo de HTML"
  },
  correct: "A"
},
{
  id: "UF6-037",
  uf: "UF6",
  text: "Nuxt se introduce en el temario como…",
  options: {
    A: "Un framework/ecosistema sobre Vue (enfoques como SSR, estructura, etc.)",
    B: "Un sustituto de NPM",
    C: "Una API del navegador"
  },
  correct: "A"
},
{
  id: "UF6-038",
  uf: "UF6",
  text: "Según el temario, Vue puede trabajar con TypeScript pero…",
  options: {
    A: "Lo impone por defecto",
    B: "No lo impone; es opcional",
    C: "Solo lo permite en Vue 1"
  },
  correct: "B"
},
{
  id: "UF6-039",
  uf: "UF6",
  text: "En Vue, enlazar clases/estilos dinámicamente se relaciona con…",
  options: {
    A: "v-bind:class y v-bind:style (o sus atajos)",
    B: "v-else",
    C: "v-slot"
  },
  correct: "A"
},
{
  id: "UF6-040",
  uf: "UF6",
  text: "¿Qué describe mejor “la plantilla constituye la vista” en Vue?",
  options: {
    A: "Que la plantilla es el HTML sobre el que se monta la app y representa la UI",
    B: "Que la plantilla reemplaza al servidor",
    C: "Que la plantilla es solo CSS"
  },
  correct: "A"
},







// =======================
// UF7 – Autenticación + CI + Despliegue (40)
// =======================

{
  id: "UF7-001",
  uf: "UF7",
  text: "Según el temario, HTTP es un protocolo “sin estado”. ¿Qué implica esto para autenticación?",
  options: {
    A: "Que el servidor recuerda siempre al usuario sin necesidad de nada extra",
    B: "Que en cada petición hay que aportar credenciales o un mecanismo equivalente",
    C: "Que no se puede autenticar en aplicaciones web"
  },
  correct: "B"
},
{
  id: "UF7-002",
  uf: "UF7",
  text: "¿Qué es la autenticación básica (Basic Auth) en el temario?",
  options: {
    A: "Enviar usuario/contraseña en cada petición HTTP al recurso protegido",
    B: "Guardar usuario/contraseña en localStorage y nunca enviarla",
    C: "Autenticarse solo una vez y no volver a enviar nada"
  },
  correct: "A"
},
{
  id: "UF7-003",
  uf: "UF7",
  text: "El servidor puede indicar autenticación básica mediante la cabecera…",
  options: {
    A: "www-authenticate: Basic",
    B: "content-type: Basic",
    C: "authorization: Server"
  },
  correct: "A"
},
{
  id: "UF7-004",
  uf: "UF7",
  text: "Cuando el navegador recibe `www-authenticate: Basic`, normalmente…",
  options: {
    A: "Muestra un diálogo estándar para pedir credenciales",
    B: "Redirige a /login automáticamente",
    C: "Bloquea la página por seguridad y cierra el navegador"
  },
  correct: "A"
},
{
  id: "UF7-005",
  uf: "UF7",
  text: "En Basic Auth, el navegador suele…",
  options: {
    A: "No guardar nada y pedir credenciales en cada recurso",
    B: "Almacenar credenciales en caché y reenviarlas automáticamente al mismo dominio",
    C: "Convertir la contraseña en JSON y guardarla permanentemente"
  },
  correct: "B"
},
{
  id: "UF7-006",
  uf: "UF7",
  text: "Si haces peticiones AJAX con fetch a un dominio donde el navegador ya pidió Basic Auth, el temario indica que…",
  options: {
    A: "Se incluirán automáticamente los datos de autenticación cacheados del dominio",
    B: "fetch jamás puede enviar credenciales",
    C: "Solo se puede autenticar con OAuth"
  },
  correct: "A"
},
{
  id: "UF7-007",
  uf: "UF7",
  text: "Para enviar Basic Auth manualmente con fetch, ¿qué cabecera se usa?",
  options: {
    A: "Authentication: Basic ...",
    B: "Authorization: Basic ...",
    C: "Token: Basic ..."
  },
  correct: "B"
},
{
  id: "UF7-008",
  uf: "UF7",
  text: "El temario avisa: en `Authorization: Basic ...` hay que tener cuidado con…",
  options: {
    A: "El espacio después de la palabra 'Basic'",
    B: "Poner 'BASIC' en mayúsculas obligatoriamente",
    C: "Que no se puede usar en HTTPS"
  },
  correct: "A"
},
{
  id: "UF7-009",
  uf: "UF7",
  text: "Según el temario, ¿qué hace `btoa()` en el ejemplo de Basic Auth?",
  options: {
    A: "Convierte a Base64 para formar la credencial Basic",
    B: "Encripta con AES automáticamente",
    C: "Valida el usuario contra el servidor"
  },
  correct: "A"
},
{
  id: "UF7-010",
  uf: "UF7",
  text: "Una forma alternativa de Basic Auth en URL (según temario) es…",
  options: {
    A: "https://usuario:password@dominio.com/recurso",
    B: "https://dominio.com/recurso?user=...&pass=...",
    C: "https://dominio.com/recurso#usuario:password"
  },
  correct: "A"
},

{
  id: "UF7-011",
  uf: "UF7",
  text: "Ventaja principal de la autenticación básica (según temario):",
  options: {
    A: "Simplicidad de uso/implementación",
    B: "Cierre de sesión estándar garantizado",
    C: "No requiere HTTPS nunca"
  },
  correct: "A"
},
{
  id: "UF7-012",
  uf: "UF7",
  text: "Un inconveniente de Basic Auth que destaca el temario sobre “cierre de sesión” es:",
  options: {
    A: "Siempre hay logout estándar con botón integrado del navegador",
    B: "No hay mecanismo estándar de cierre de sesión; puede depender de cerrar navegador/inactividad",
    C: "El logout borra automáticamente cookies del sistema"
  },
  correct: "B"
},
{
  id: "UF7-013",
  uf: "UF7",
  text: "Sobre seguridad en Basic Auth, el temario indica que…",
  options: {
    A: "Las credenciales se envían en claro, por lo que debe usarse solo con HTTPS",
    B: "Las credenciales viajan cifradas aunque sea HTTP",
    C: "Solo es insegura si se usa JSON"
  },
  correct: "A"
},
{
  id: "UF7-014",
  uf: "UF7",
  text: "Otro inconveniente de Basic Auth indicado en el temario es:",
  options: {
    A: "No permite usar JavaScript en el cliente",
    B: "No incorpora integración con servicios de terceros (Google/Facebook)",
    C: "No funciona con APIs nunca"
  },
  correct: "B"
},
{
  id: "UF7-015",
  uf: "UF7",
  text: "En Basic Auth, un problema de modelo (según temario) es que…",
  options: {
    A: "El usuario debe compartir su contraseña con la aplicación",
    B: "La contraseña nunca se envía a ningún sitio",
    C: "Solo se permite si hay cookies"
  },
  correct: "A"
},
{
  id: "UF7-016",
  uf: "UF7",
  text: "El temario menciona que muchas APIs permiten sustituir contraseña por…",
  options: {
    A: "Tokens de acceso",
    B: "Cookies de sesión del navegador",
    C: "Variables globales en window"
  },
  correct: "A"
},
{
  id: "UF7-017",
  uf: "UF7",
  text: "Una ventaja de tokens de acceso frente a contraseña (según temario) es:",
  options: {
    A: "No pueden anularse nunca",
    B: "Pueden anularse y definir permisos (scopes) para limitar acceso",
    C: "Siempre permiten acceso total a todos los servicios"
  },
  correct: "B"
},
{
  id: "UF7-018",
  uf: "UF7",
  text: "El temario pone un ejemplo de permisos en tokens: un token de solo lectura en…",
  options: {
    A: "La API de GitHub",
    B: "El protocolo FTP",
    C: "El DOM del navegador"
  },
  correct: "A"
},
{
  id: "UF7-019",
  uf: "UF7",
  text: "La autenticación basada en sesiones se asocia especialmente a…",
  options: {
    A: "Aplicaciones web convencionales generadas por servidor (páginas dinámicas)",
    B: "Apps sin servidor (solo HTML estático) siempre",
    C: "Exclusivamente SPAs que consumen APIs de terceros"
  },
  correct: "A"
},
{
  id: "UF7-020",
  uf: "UF7",
  text: "Según el temario, si tienes un cliente SPA que accede a una API (propia o de terceros), normalmente necesitas un mecanismo compatible con la API, típicamente…",
  options: {
    A: "Autenticación por tokens (OpenID/OAuth, etc.)",
    B: "Autenticación por `prompt()` en JavaScript",
    C: "Autenticación por `required` en inputs"
  },
  correct: "A"
},

{
  id: "UF7-021",
  uf: "UF7",
  text: "¿Qué describe mejor OpenID/OAuth en el temario?",
  options: {
    A: "Autenticación basada en tokens para integración con servicios de terceros",
    B: "Un sistema para compilar CSS",
    C: "Un formato alternativo a JSON"
  },
  correct: "A"
},
{
  id: "UF7-022",
  uf: "UF7",
  text: "En el temario se menciona que una API puede ser parte de la aplicación o de terceros. ¿Qué consecuencia tiene esto sobre autenticación en SPAs?",
  options: {
    A: "Que el cliente siempre puede elegir cualquier mecanismo sin restricciones",
    B: "Que suele ser necesario usar un mecanismo compatible con la API",
    C: "Que no se puede autenticar nunca contra APIs"
  },
  correct: "B"
},
{
  id: "UF7-023",
  uf: "UF7",
  text: "Integración continua (CI), según el temario, consiste principalmente en…",
  options: {
    A: "Ejecutar el CSS en el servidor y guardarlo en localStorage",
    B: "Integrar cambios frecuentemente y validar (tests/build) de forma automatizada",
    C: "Hacer deploy manual cada semana"
  },
  correct: "B"
},
{
  id: "UF7-024",
  uf: "UF7",
  text: "GitHub Actions se estudia en la UF7 como…",
  options: {
    A: "Herramienta de integración continua (pipelines/automatización en GitHub)",
    B: "Framework para construir SPAs",
    C: "Gestor de paquetes alternativo a NPM"
  },
  correct: "A"
},
{
  id: "UF7-025",
  uf: "UF7",
  text: "La “gestión de secretos” en CI se refiere a…",
  options: {
    A: "Guardar contraseñas/tokens de forma segura para usarlos en workflows sin exponerlos en código",
    B: "Comprimir el proyecto con ZIP para que no se vea",
    C: "Ocultar variables con CSS"
  },
  correct: "A"
},
{
  id: "UF7-026",
  uf: "UF7",
  text: "¿Cuál es una mala práctica clara en CI/CD según la idea de 'secrets'?",
  options: {
    A: "Usar variables de entorno/secretos del repositorio",
    B: "Hardcodear tokens/keys en el código o en el repo",
    C: "Usar permisos mínimos para tokens"
  },
  correct: "B"
},
{
  id: "UF7-027",
  uf: "UF7",
  text: "El temario separa CI de “despliegues”. ¿Qué es un despliegue en este contexto?",
  options: {
    A: "La publicación/puesta en producción de la aplicación en un servidor/hosting",
    B: "La creación de variables con let",
    C: "El parseo del HTML para crear el DOM"
  },
  correct: "A"
},
{
  id: "UF7-028",
  uf: "UF7",
  text: "¿Qué opción encaja con 'fundamentos del despliegue' para apps cliente?",
  options: {
    A: "Publicar archivos estáticos (HTML/CSS/JS) en un hosting/servidor accesible",
    B: "Subir solo el package.json y nada más",
    C: "Ejecutar NodeJS en el navegador del usuario"
  },
  correct: "A"
},
{
  id: "UF7-029",
  uf: "UF7",
  text: "GitHub Pages, según el temario, se usa para…",
  options: {
    A: "Desplegar sitios/aplicaciones estáticas directamente desde un repositorio",
    B: "Ejecutar bases de datos en el navegador",
    C: "Reemplazar OAuth por Basic Auth"
  },
  correct: "A"
},
{
  id: "UF7-030",
  uf: "UF7",
  text: "El temario menciona despliegue en cloud con almacenamiento de objetos. ¿Qué servicios aparecen?",
  options: {
    A: "AWS S3 y Azure Blob Storage",
    B: "AWS Lambda y Azure Functions",
    C: "EC2 y VirtualBox"
  },
  correct: "A"
},

{
  id: "UF7-031",
  uf: "UF7",
  text: "¿Qué describe mejor AWS S3 / Azure Blob Storage en este tema?",
  options: {
    A: "Servicios para alojar archivos estáticos (hosting de front-end) mediante almacenamiento",
    B: "Servicios para ejecutar SQL dentro del navegador",
    C: "Frameworks para Vue"
  },
  correct: "A"
},
{
  id: "UF7-032",
  uf: "UF7",
  text: "El despliegue “mediante integración continua” implica que…",
  options: {
    A: "Los cambios se construyen y despliegan automáticamente al pasar el pipeline",
    B: "Se despliega a mano siempre desde el PC del alumno",
    C: "Solo se despliega si el usuario hace logout"
  },
  correct: "A"
},
{
  id: "UF7-033",
  uf: "UF7",
  text: "En un flujo CI/CD típico del temario, el orden lógico sería:",
  options: {
    A: "Deploy → escribir código → tests",
    B: "Escribir código → commit/push → build/tests → deploy",
    C: "Tests → borrar repo → deploy"
  },
  correct: "B"
},
{
  id: "UF7-034",
  uf: "UF7",
  text: "¿Qué tipo de aplicaciones obliga muchas veces a adoptar un tipo de autenticación definido por el servidor?",
  options: {
    A: "Aplicaciones web convencionales basadas en páginas dinámicas creadas por el servidor",
    B: "HTML estático sin servidor siempre",
    C: "Un script suelto en NodeJS"
  },
  correct: "A"
},
{
  id: "UF7-035",
  uf: "UF7",
  text: "El temario diferencia app convencional vs SPA. En una SPA que consume API, ¿qué es común usar para no reenviar usuario/contraseña siempre?",
  options: {
    A: "Tokens (por ejemplo con OAuth/OpenID o tokens propios)",
    B: "CSS variables",
    C: "Atributo pattern en inputs"
  },
  correct: "A"
},
{
  id: "UF7-036",
  uf: "UF7",
  text: "¿Qué respuesta encaja mejor con por qué Basic Auth aumenta vulnerabilidad según el temario?",
  options: {
    A: "Porque las credenciales se envían en cada petición",
    B: "Porque usa JSON en vez de XML",
    C: "Porque el servidor no puede devolver 401"
  },
  correct: "A"
},
{
  id: "UF7-037",
  uf: "UF7",
  text: "En Basic Auth, el servidor cuando no permite acceso suele responder con…",
  options: {
    A: "Código 200 OK",
    B: "Código 401 (acceso prohibido/no autorizado) y cabecera correspondiente",
    C: "Código 500 siempre"
  },
  correct: "B"
},
{
  id: "UF7-038",
  uf: "UF7",
  text: "El temario menciona que APIs como GitHub permiten tokens para no usar la contraseña principal. ¿Cuál es una ventaja clave?",
  options: {
    A: "Puedes revocarlos sin cambiar la contraseña de la cuenta",
    B: "No necesitan HTTPS nunca",
    C: "Siempre dan permisos de administrador"
  },
  correct: "A"
},
{
  id: "UF7-039",
  uf: "UF7",
  text: "En CI con GitHub Actions, ¿por qué es importante 'gestión de secretos'?",
  options: {
    A: "Para evitar exponer tokens/keys en el repo y permitir despliegues/acciones seguras",
    B: "Porque si no, no compila el HTML",
    C: "Porque sin secretos no se puede usar CSS oscuro"
  },
  correct: "A"
},
{
  id: "UF7-040",
  uf: "UF7",
  text: "Si una SPA NO usa lógica de servidor (solo cliente) el temario sugiere que…",
  options: {
    A: "No es posible autenticación en ningún caso",
    B: "Se pueden elegir mecanismos de autenticación para controlar el acceso al cliente",
    C: "Obligatoriamente debes usar sesiones de servidor"
  },
  correct: "B"
},




];


/* ----------------------------- Helpers ----------------------------- */
const $ = (s) => document.querySelector(s);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function calcGrade(total, correct, wrong) {
  const penalty = Math.floor(wrong / 3);
  const net = clamp(correct - penalty, 0, total);
  const grade = clamp((net / total) * 4, 0, 4);
  return { penalty, net, grade: Math.round(grade * 100) / 100 };
}

/* ----------------------------- DOM ----------------------------- */
const elNumQuestions = $("#numQuestions");
const btnStart = $("#btnStart");
const btnReset = $("#btnReset");
const btnNext = $("#btnNext");
const btnEnd = $("#btnEnd");

const statBankTotal = $("#statBankTotal");
const statBankRemaining = $("#statBankRemaining");
const statInTest = $("#statInTest");
const statCorrect = $("#statCorrect");
const statWrong = $("#statWrong");
const statPenalty = $("#statPenalty");
const statNetCorrect = $("#statNetCorrect");
const statGrade = $("#statGrade");

const badgeUF = $("#badgeUF");
const badgeDifficulty = $("#badgeDifficulty");
const progressText = $("#progressText");
const progressFill = $("#progressFill");

const questionText = $("#questionText");
const answersBox = $("#answers");
const feedback = $("#feedback");

/* ----------------------------- Estado ----------------------------- */
const state = {
  bankIds: new Set(QUESTIONS.map((q) => q.id)),
  test: [],
  i: 0,
  answered: false,
  correct: 0,
  wrong: 0,

  // Lo que se muestra (reordenado)
  shown: {
    options: null,       // {A,B,C} reordenado
    correctLetter: null, // "A"|"B"|"C" en pantalla
  },

  // Bolsa balanceada para que la correcta salga repartida entre A/B/C
  // (se rellena al iniciar cada test)
  correctBag: [],
};

/* ----------------------------- UI ----------------------------- */
function setFeedback(kind, msg) {
  feedback.classList.remove("neutral", "ok", "bad");
  feedback.classList.add(kind);
  feedback.textContent = msg;
}

function updateStats() {
  const bankTotal = QUESTIONS.length;
  const bankRemaining = state.bankIds.size;

  const totalTest = state.test.length;
  const at = totalTest ? Math.min(state.i + 1, totalTest) : 0;

  statBankTotal.textContent = bankTotal;
  statBankRemaining.textContent = bankRemaining;
  statInTest.textContent = `${at}/${totalTest}`;

  statCorrect.textContent = state.correct;
  statWrong.textContent = state.wrong;

  if (totalTest) {
    const { penalty, net, grade } = calcGrade(totalTest, state.correct, state.wrong);
    statPenalty.textContent = penalty;
    statNetCorrect.textContent = net;
    statGrade.textContent = `${grade.toFixed(2)} / 4.00`;

    const pct = Math.round((at / totalTest) * 100);
    progressFill.style.width = `${pct}%`;
  } else {
    statPenalty.textContent = "0";
    statNetCorrect.textContent = "0";
    statGrade.textContent = "0.00 / 4.00";
    progressFill.style.width = "0%";
  }
}

function lockAnswers() {
  answersBox.querySelectorAll(".answerBtn").forEach((b) => (b.disabled = true));
}

function markAnswers(picked) {
  const correct = state.shown.correctLetter;
  answersBox.querySelectorAll(".answerBtn").forEach((b) => {
    const c = b.dataset.choice;
    b.classList.remove("picked", "correct", "wrong");
    if (c === picked) b.classList.add("picked");
    if (c === correct) b.classList.add("correct");
    if (c === picked && picked !== correct) b.classList.add("wrong");
  });
}

/* -----------------------------
   Correcta aleatoria, pero balanceada (≈ 1/3 A,B,C)
   - Construimos una "bolsa" con tantas A/B/C como haga falta
   - La mezclamos y vamos sacando una por pregunta
------------------------------ */
function buildCorrectBag(n) {
  const letters = [];
  const base = Math.floor(n / 3);
  const rem = n % 3;

  // base iguales
  for (let i = 0; i < base; i++) letters.push("A", "B", "C");

  // resto: elegimos aleatoriamente qué letras se llevan el extra
  const extras = shuffle(["A", "B", "C"]).slice(0, rem);
  letters.push(...extras);

  return shuffle(letters);
}

function buildShownOptions(q, targetLetter) {
  const correctText = q.options[q.correct];
  const wrongTexts = ["A", "B", "C"]
    .filter((L) => L !== q.correct)
    .map((L) => q.options[L]);

  const otherLetters = ["A", "B", "C"].filter((L) => L !== targetLetter);
  const shuffledWrongs = shuffle(wrongTexts);

  const shown = { A: "", B: "", C: "" };
  shown[targetLetter] = correctText;
  shown[otherLetters[0]] = shuffledWrongs[0];
  shown[otherLetters[1]] = shuffledWrongs[1];

  return { options: shown, correctLetter: targetLetter };
}

function renderAnswers(shownOptions) {
  answersBox.innerHTML = "";
  ["A", "B", "C"].forEach((letter) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "answerBtn";
    b.dataset.choice = letter;
    b.innerHTML = `<span class="answerLetter">${letter}</span><span class="answerText">${shownOptions[letter]}</span>`;
    b.addEventListener("click", () => choose(letter));
    answersBox.appendChild(b);
  });
}

function renderQuestion() {
  const q = state.test[state.i];
  if (!q) return;

  // Sacamos una letra objetivo de la bolsa (balanceada)
  const target = state.correctBag[state.i] || shuffle(["A", "B", "C"])[0];
  state.shown = buildShownOptions(q, target);

  badgeUF.textContent = q.uf;
  badgeDifficulty.textContent = "—";
  progressText.textContent = `Pregunta ${state.i + 1} de ${state.test.length} · Banco restante: ${state.bankIds.size}`;

  questionText.textContent = q.text;
  renderAnswers(state.shown.options);

  state.answered = false;
  btnNext.disabled = true;
  btnEnd.disabled = false;

  setFeedback("neutral", "Elige A, B o C. Se corrige al instante.");
  updateStats();
}

/* ----------------------------- Motor ----------------------------- */
function buildTest() {
  const n = Number(elNumQuestions.value) || 20;
  const available = QUESTIONS.filter((q) => state.bankIds.has(q.id));
  return shuffle(available).slice(0, Math.min(n, available.length));
}

function startTest() {
  state.test = buildTest();
  state.i = 0;
  state.answered = false;
  state.correct = 0;
  state.wrong = 0;

  // bolsa balanceada para este test
  state.correctBag = buildCorrectBag(state.test.length);

  btnReset.disabled = false;

  if (state.test.length === 0) {
    badgeUF.textContent = "FIN";
    badgeDifficulty.textContent = "—";
    questionText.textContent = "No quedan preguntas en el banco. Reinicia para empezar otra vez.";
    answersBox.innerHTML = "";
    btnNext.disabled = true;
    btnEnd.disabled = true;
    setFeedback("ok", "Banco completado.");
    updateStats();
    return;
  }

  renderQuestion();
}

function choose(letter) {
  if (state.answered) return;

  state.answered = true;
  lockAnswers();
  markAnswers(letter);

  if (letter === state.shown.correctLetter) {
    state.correct++;
    const q = state.test[state.i];
    state.bankIds.delete(q.id);
    setFeedback("ok", "Correcto");
  } else {
    state.wrong++;
    setFeedback("bad", "Incorrecto");
  }

  btnNext.disabled = false;
  btnNext.textContent = state.i >= state.test.length - 1 ? "Ver resultado" : "Siguiente";
  updateStats();
}

function next() {
  if (!state.test.length) return;
  if (state.i >= state.test.length - 1) {
    endTest();
    return;
  }
  state.i++;
  renderQuestion();
}

function endTest() {
  const total = state.test.length;
  const { penalty, net, grade } = calcGrade(total, state.correct, state.wrong);

  badgeUF.textContent = "FIN";
  badgeDifficulty.textContent = "—";
  answersBox.innerHTML = "";

  questionText.textContent =
    `Test terminado · Aciertos: ${state.correct} · Fallos: ${state.wrong} · ` +
    `Penalización: ${penalty} · Aciertos netos: ${net} · Nota: ${grade.toFixed(2)} / 4.00`;

  setFeedback("neutral", "Pulsa “Iniciar test” para otro test (con banco actualizado) o “Reiniciar” para reset total.");
  btnNext.disabled = true;
  btnEnd.disabled = true;

  updateStats();
}

function resetAll() {
  state.bankIds = new Set(QUESTIONS.map((q) => q.id));
  state.test = [];
  state.i = 0;
  state.answered = false;
  state.correct = 0;
  state.wrong = 0;
  state.correctBag = [];

  badgeUF.textContent = "UF—";
  badgeDifficulty.textContent = "—";
  progressText.textContent = "Pulsa “Iniciar test”";
  progressFill.style.width = "0%";

  questionText.textContent = "Banco reiniciado. Pulsa “Iniciar test”.";
  answersBox.innerHTML = "";
  btnNext.disabled = true;
  btnEnd.disabled = true;

  setFeedback("neutral", "Listo.");
  updateStats();
}

/* ----------------------------- Eventos + init ----------------------------- */
btnStart.addEventListener("click", startTest);
btnReset.addEventListener("click", resetAll);
btnNext.addEventListener("click", next);
btnEnd.addEventListener("click", endTest);

function init() {
  btnReset.disabled = false;
  btnNext.disabled = true;
  btnEnd.disabled = true;

  badgeUF.textContent = "UF—";
  badgeDifficulty.textContent = "—";
  progressText.textContent = "Pulsa “Iniciar test”";
  progressFill.style.width = "0%";

  setFeedback("neutral", "Listo. (La correcta cambia de lugar A/B/C de forma aleatoria y equilibrada).");
  updateStats();
}
init();

# RIUDICC · Comunidad

Sitio comunitario de **RIUDICC**, un proyecto Erasmus+ (Capacity Building in Higher Education). Reúne:

- convocatorias de movilidad;
- el observatorio de internacionalización;
- testimonios;
- la guía para estudiantes;
- el asistente de movilidad.

Está disponible en español, inglés, italiano y francés.

> Cofinanciado por la Unión Europea. No obstante, los puntos de vista y opiniones expresados son exclusivamente los del autor o autores y no reflejan necesariamente los de la Unión Europea o los de la autoridad que concede la subvención. Ni la Unión Europea ni la autoridad que concede la subvención pueden ser consideradas responsables de ellos.

## Cómo está hecho

Es un sitio estático: no necesita servidor, base de datos ni instalación.

| Archivo | Qué contiene |
|---|---|
| `index.html` | Todo el sitio: páginas, estilos y lógica |
| `404.html` | Página de «no encontrada» |
| `data/ofertas.js` | Convocatorias y programas que abren cada año |
| `data/comunidad.js` | Equipo, testimonios, menciones en redes y créditos |
| `data/contenido.js` | Noticias y textos de la red |
| `data/servicios.js` | Servicios gratuitos, asesorías y guía para estudiantes |
| `data/asistente.js` | Preguntas frecuentes del asistente de movilidad |
| `data/impacto.js` | Página «Capacitación e impacto» |
| `data/interfaz.js` | Textos de la interfaz en los cuatro idiomas |
| `data/observatorio.js`, `data/movilidad.js`, `data/estudios.js`, `data/mundo.js` | Datos y mapa del observatorio. El archivo `mundo.js` no se edita a mano |
| `img/` | Logos, noticias, menciones y fotos de testimonios |
| `.nojekyll` | Indica a GitHub Pages que publique los archivos tal cual |

Cada archivo de `data/` tiene esta forma: `window.NOMBRE=` seguido de **JSON válido** y un `;` al final. Si una coma o unas comillas quedan mal, la sección afectada deja de mostrarse. Antes de guardar, revisa el cambio en un validador de JSON, por ejemplo jsonlint.com.

## Cómo actualizar el contenido

En GitHub puedes editar cualquier archivo con el icono del lápiz. Para guardar, pulsa **Commit changes**; el sitio se actualiza en uno o dos minutos.

### Añadir una convocatoria (`data/ofertas.js`)

Copia una entrada existente, pégala justo después de `window.OFERTAS=[` y cambia los campos:

```json
{
  "id": "nombre-corto-unico-2027",
  "estado": "Aprobada",
  "tipo_registro": "convocatoria",
  "titulo": "Nombre de la beca o convocatoria",
  "entidad": "Quién la ofrece",
  "tipo": "Beca",
  "pais": "País de destino",
  "nivel": "Grado | Postgrado | Investigadores | Todos",
  "modalidad": "Presencial | Virtual | Mixta",
  "area": "Todas",
  "fecha_limite": "AAAA-MM-DD",
  "cubre": "Qué cubre",
  "descripcion": "Requisitos y detalles en dos o tres frases.",
  "enlace": "https://enlace-oficial",
  "apoyos_inclusion": false
},
```

- Solo se muestran las entradas con `"estado": "Aprobada"`.
- Las convocatorias vencidas se ocultan solas.
- Para un **programa que abre cada año**:
  - usa `"tipo_registro": "programa"`;
  - deja `fecha_limite` vacío;
  - explica en `"apertura"` cuándo suele abrir.
- Si solo aplica a República Dominicana, añade `"solo_pais": "DO"`.

### Añadir un testimonio (`data/comunidad.js` → `testimonios`)

1. Consigue **por escrito** la autorización de la persona para publicar su nombre, su texto y su foto.
2. Sube la foto a `img/testimonios/`.
3. Copia la entrada de un testimonio existente y cambia `nombre`, `institucion`, `carrera`, `movilidad`, `texto` (frase para la tarjeta), `parrafos` (el texto íntegro, tal como lo envió la persona), `consejo`, `foto` y `foto_alt`. Si la persona sale pequeña en la tarjeta, `foto_posicion` (por ejemplo `"50% 80%"`) mueve el encuadre hacia abajo.
4. Deja `"permiso": true` solo si tienes esa autorización.

### Añadir una mención en redes (`data/comunidad.js` → `menciones`)

```json
{"red": "linkedin", "autor": "Universidad X", "fecha": "AAAA-MM-DD",
 "titulo": "Título de la publicación", "imagen": "img/menciones/archivo.jpg",
 "url": "https://enlace-a-la-publicacion"}
```

Mejor siempre con título e imagen: en la columna lateral las tarjetas se ven ordenadas y del mismo tamaño. Si de verdad no hay forma de conseguir la imagen ni el título de una publicación de Instagram, se puede poner solo el enlace con `"embed": true`; el sitio la muestra incrustada, pero ocupa mucho más espacio y se ve distinta del resto, así que conviene cambiarla por una tarjeta en cuanto se pueda.

```json
{"red": "instagram", "fecha": "AAAA-MM-DD", "url": "https://www.instagram.com/p/CODIGO/", "embed": true}
```

- En `red` va `linkedin`, `facebook` o `instagram`.
- Solo se muestran las menciones que tienen título e imagen.
- La imagen va en `img/menciones/`. Una captura de la publicación sirve.

### Añadir un estudio sobre movilidad (`data/estudios.js`)

Copia una entrada existente y cambia sus datos. Al principio del archivo se explica cada campo. Comprueba antes el título, los autores y el enlace en la página original.

- **Solo estudios que se puedan leer completos**, sin pagar ni pedir autorización. El enlace debe llevar a la página donde está el texto.
- Lo que añadas sale a la vez en la página «Estudios sobre movilidad» y en el mapa del observatorio.
- Los estudios de «Movilidad inclusiva» (`data/servicios.js`) también se suman solos.
- `pais` es el país donde trabaja quien firma primero (o la sede u oficina del organismo que lo publica, con `"organismo": true`); `estudia`, el lugar que trata el estudio.
- Si es de una universidad de la red, añade `"red"` con su `slug`.
- Las publicaciones de `produccion` aparecen solas en el mapa: no las repitas.
- Al terminar, cambia la fecha de `actualizado`.

### Datos de movilidad de cada universidad (`data/movilidad.js`)

- **Sin fuente no se publica.** La cifra debe salir de un documento o página de la propia universidad, y `url` lleva a él.
- `cuenta` dice qué se contó. Si la fuente no da un dato, se pone `null`, nunca `0`.
- No se publican datos personales ni se suman universidades entre sí.

### Enlace de cada universidad en el Observatorio (`data/comunidad.js` → `micro_observatorios`)

- `"tipo": "observatorio"` si la universidad ya tiene micro-observatorio; `"tipo": "relaciones"` si el enlace es a su página de relaciones internacionales.
- `nombre` es el texto del botón: el nombre que usa la propia universidad en esa página. No se traduce.

### Añadir una publicación (`data/comunidad.js` → `produccion`)

Sube el PDF a `docs/publicaciones/` y copia una entrada existente. Campos: `slug` (único, sin espacios), `tipo` (Artículo, Ponencia, Conferencia, Discurso…), `anio`, `titulo`, `autores` (lista), `autores_cita` (como deben aparecer al citar, p. ej. `"Ruiz San Román, J. A."`), `orcid` (lista en el mismo orden que `autores`, p. ej. `"0000-0002-1825-0097"`; deja `""` si alguien no tiene), `doi` (solo el código, p. ej. `"10.5281/zenodo.1234567"`), `institucion`, `revista_evento`, `temas` (2 o 3, para la «Huella temática»), `resumen`, `palabras_clave`, `texto` (párrafos en HTML: `<p>…</p>`, subtítulos con `<h3>`), `nota` y `pdf`. Si solo hay enlace externo, usa `enlace` en lugar de `texto` y `pdf`.

### Textos de la interfaz (`data/interfaz.js`)

Cada texto aparece cuatro veces, una por idioma (`es`, `en`, `it`, `fr`). Si cambias un texto, cámbialo en los cuatro.

## Cómo colaborar

- **Sin saber de código:** en la pestaña **Issues › New issue** hay formularios para proponer una convocatoria, un ajuste, un testimonio o una mención. El equipo los revisa y los publica.
- **Con cuenta de GitHub:** abre el archivo, pulsa el lápiz, haz el cambio y elige **Propose changes**. El cambio queda pendiente hasta que alguien del equipo lo aprueba.
- **Equipo editor:** quienes tienen permiso de escritura pueden editar directamente, siguiendo las instrucciones de arriba.

Normas: no publicar datos personales sin autorización escrita, ni documentos internos del proyecto (diagnósticos, entregables o actas) sin aprobación de la coordinación.

**Caché:** GitHub Pages guarda cada archivo hasta 10 minutos en el navegador de quien visita el sitio, así que un cambio puede tardar ese tiempo en verse. Para verlo al instante, recarga con **Ctrl + F5**. Si cambias `index.html` y también algún archivo de `data/`, sube el número `?v=` de las líneas `<script src="data/…">` al final de `index.html`.

## Publicación

El sitio se publica con **GitHub Pages**: *Settings › Pages › Deploy from a branch › `main` / root*.

## Licencias

Contenidos bajo CC BY 4.0 (salvo indicación) y código bajo licencia MIT. Detalles en [LICENSE.md](LICENSE.md).

## Visitas

El sitio cuenta visitas con GoatCounter (sin cookies), solo en `riudicc.github.io` y `riudicc.org`. El panel está en https://riudicc.goatcounter.com una vez creada la cuenta con el código `riudicc`.

## Créditos

Plataforma digital, comunicación y difusión (WP6): Universidad Politécnica Salesiana (UPS). Los créditos completos están en el sitio.

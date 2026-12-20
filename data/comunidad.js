/* Datos de la comunidad: equipo, producción científica, blog, redes y testimonios.
   - Lo que va después del signo igual y antes del ";" final es JSON válido.
   - EQUIPO: "institucion" es el identificador de la universidad (ver "slug" en data/contenido.js)
     o "red" para cargos de toda la red. "fuente" es la noticia de donde salió el dato.
     Cambiar "confirmado" a true cuando la universidad lo confirme. "correo" es opcional.
     "etapa": "pionera" marca a quien ya no está en el cargo pero se le reconoce su aporte
     (aparece en el bloque de reconocimiento, no como contacto actual).
   - BUZONES: correos institucionales del proyecto en cada universidad (no personales).
     Los correos personales en "correo" solo se llenan cuando la persona acepta que se publiquen.
   - OBSERVATORIO_EQUIPO: quién coordina el observatorio. "rol" puede ser director, europa, caribe
     o america_latina (los nombres de cada rol, en los cuatro idiomas, están en data/interfaz.js: obs_rol_...).
     El nombre debe coincidir con el de EQUIPO para que el cargo aparezca también en su universidad.
   - ENTREGABLES: número de entregables del proyecto que aparece en la portada; actualizar "total" cuando cambie.
   - MICRO_OBSERVATORIOS: enlace al micro-observatorio de cada universidad, por "institucion".
     Con "en_construccion": true el enlace se muestra con la nota «en construcción».
     Los que tienen datos cargados en data/observatorios.js también aparecen solos.
   - PRODUCCIÓN: un bloque por publicación:
     {"titulo": "...", "autores": ["Nombre Apellido"], "anio": 2027, "tipo": "Artículo",
      "revista_evento": "Nombre de la revista o congreso", "enlace": "https://doi.org/...",
      "temas": ["internacionalización", "inclusión"], "idioma": "es"}
   - BLOG: un bloque por entrada; se publica solo con "permiso": true:
     {"slug": "linares-feria-2025", "titulo": {"es": "...", "en": "..."}, "autor": "Nombre",
      "cargo": "...", "institucion": "universidad_del_azuay", "evento": "...", "fecha": "2025-10-20",
      "extracto": {"es": "..."}, "texto": {"es": "<p>...</p>"}, "permiso": true}
   - TESTIMONIOS: se publican solo con "permiso": true (el formulario del sitio genera el bloque).
     {"nombre": "...", "institucion": "universidad_autonoma_santo_domingo", "carrera": "Educación",
      "texto": "...", "foto": "img/testimonios/nombre-apellido.jpg", "permiso": true}
     La foto va en img/testimonios/ (horizontal, unos 800 px de ancho). Sin foto se dibuja una ilustración.
     Los bloques con "ejemplo": true son de muestra (texto de relleno): se ocultan solos en cuanto
     haya un testimonio real publicado, y se pueden borrar.
   - REDES: perfiles oficiales; aparecen como botones en el pie y en Contacto (red: facebook, linkedin, instagram).
   - Si linkedin_proyecto queda vacío, la página muestra solo la búsqueda de #riudicc. */
/* "menciones": publicaciones de universidades u otras cuentas que mencionan a RIUDICC.
   red: linkedin | facebook | instagram; autor: quién publicó; fecha: AAAA-MM-DD; titulo: título de la publicación; imagen: miniatura en img/menciones/; url: enlace.
   Solo se muestran las que tienen título e imagen. */
window.COMUNIDAD={
 "linkedin_proyecto": "https://www.linkedin.com/company/riudicc",
 "hashtag": "riudicc",
 "correo_red": "info@riudicc.org",
 "correo_comunidad": "",
 "equipo": [
  {
   "nombre": "José Antonio Ruiz San Román",
   "institucion": "universidad_complutense_madrid",
   "cargo": {
    "es": "Director de RIUDICC"
   },
   "correo": "",
   "fuente": "segundo-encuentro",
   "confirmado": false
  },
  {
   "nombre": "José Carlos Cámara",
   "institucion": "universidad_complutense_madrid",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "María del Carmen Salgado Santamaría",
   "institucion": "universidad_complutense_madrid",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  },
  {
   "nombre": "Lola Prieto",
   "institucion": "universidad_complutense_madrid",
   "cargo": {
    "es": "Unidad de Proyectos Educativos Europeos y Oficina de Relaciones Internacionales"
   },
   "correo": "",
   "fuente": "buenas-expectativas-america-latina-caribe-programas-europeos-movilidad",
   "confirmado": false
  },
  {
   "nombre": "María Teresa García Fernández",
   "institucion": "universidad_complutense_madrid",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Sebastiano Nucera",
   "institucion": "universita_studi_messina",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Lucía Linares Diamant",
   "institucion": "red",
   "cargo": {
    "es": "Pionera de RIUDICC. Impulsó la red desde sus inicios como Responsable de Desarrollo y Capacidades.",
    "en": "RIUDICC pioneer. She drove the network from its beginnings as Head of Development and Capacity Building.",
    "it": "Pioniera di RIUDICC. Ha promosso la rete fin dai suoi inizi come Responsabile di Sviluppo e Capacità.",
    "fr": "Pionnière de RIUDICC. Elle a porté le réseau dès ses débuts comme responsable du Développement et des Capacités."
   },
   "correo": "",
   "fuente": "segundo-encuentro",
   "confirmado": false,
   "etapa": "pionera"
  },
  {
   "nombre": "Marcelo Calle Calle",
   "institucion": "universidad_del_azuay",
   "cargo": {
    "es": "Director del Departamento de Relaciones Internacionales"
   },
   "correo": "",
   "fuente": "visita_internacional",
   "confirmado": false
  },
  {
   "nombre": "Genoveva Malo Toral",
   "institucion": "universidad_del_azuay",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Sofía Cordero",
   "institucion": "universidad_del_azuay",
   "cargo": {
    "es": "Departamento de Relaciones Internacionales"
   },
   "correo": "",
   "fuente": "encuentro_guatemala_uazuay",
   "confirmado": false
  },
  {
   "nombre": "Javier Francisco Toral Iñiguez",
   "institucion": "universidad_politecnica_salesiana",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Esteban Mauricio Inga Ortega",
   "institucion": "universidad_politecnica_salesiana",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Ángel Luis Torres Toukoumidis",
   "institucion": "universidad_politecnica_salesiana",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  },
  {
   "nombre": "Elizabeth Céspedes Ochoa",
   "institucion": "universidad_ciencias_artes_chiapas",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Alberto Nahun Zuart Garduño",
   "institucion": "universidad_ciencias_artes_chiapas",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Hugo Rojas",
   "institucion": "universidad_ciencias_artes_chiapas",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Fanny López",
   "institucion": "universidad_ciencias_artes_chiapas",
   "cargo": {
    "es": "Rectora"
   },
   "correo": "",
   "fuente": "segundo-encuentro",
   "confirmado": false
  },
  {
   "nombre": "Amira López Habib",
   "institucion": "universidad_ciencias_artes_chiapas",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Claudia Araceli Madariaga Aguilar",
   "institucion": "universidad_politecnica_chiapas",
   "cargo": {
    "es": "Enlace institucional del proyecto RIUDICC"
   },
   "correo": "",
   "fuente": "upechiapas-ife-conference-2026-colaboracion-internacional-educacion",
   "confirmado": false
  },
  {
   "nombre": "Olga María Moscoso Portillo",
   "institucion": "universidad_san_carlos_guatemala",
   "cargo": {
    "es": "Coordinadora General de Cooperación y Relaciones Internacionales"
   },
   "correo": "",
   "fuente": "segundo-encuentro",
   "confirmado": false
  },
  {
   "nombre": "Alejandra Rojas",
   "institucion": "universidad_san_carlos_guatemala",
   "cargo": {
    "es": "Gestora de Proyectos Internacionales y Movilidad Académica"
   },
   "correo": "",
   "fuente": "encuentro_guatemala_uazuay",
   "confirmado": false
  },
  {
   "nombre": "Madeleine Benfeldt",
   "institucion": "universidad_san_carlos_guatemala",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  },
  {
   "nombre": "Zaida Vernon",
   "institucion": "universidad_san_carlos_guatemala",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  },
  {
   "nombre": "Alix Van Zandt",
   "institucion": "universidad_valle_guatemala",
   "cargo": {
    "es": "Directora de Internacionalización"
   },
   "correo": "",
   "fuente": "taller-analisis",
   "confirmado": false
  },
  {
   "nombre": "Estefanía Arriola Ordóñez",
   "institucion": "universidad_valle_guatemala",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Fernando Antonio Escalante Arévalo",
   "institucion": "universidad_valle_guatemala",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Diego Estuardo Mejía Saquic",
   "institucion": "universidad_valle_guatemala",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Arelis Subero",
   "institucion": "universidad_autonoma_santo_domingo",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Suany Elizabeth Rosario Díaz",
   "institucion": "universidad_autonoma_santo_domingo",
   "cargo": {
    "es": "Contacto de RIUDICC en República Dominicana",
    "en": "RIUDICC contact in the Dominican Republic",
    "it": "Referente di RIUDICC nella Repubblica Dominicana",
    "fr": "Contact de RIUDICC en République dominicaine"
   },
   "correo": "srosario64@uasd.edu.do",
   "fuente": "",
   "confirmado": true
  },
  {
   "nombre": "Emilio Mínguez Torres",
   "institucion": "universidad_caribe_unicaribe",
   "cargo": {},
   "correo": "",
   "fuente": "segundo-encuentro",
   "confirmado": false
  },
  {
   "nombre": "Ricardo Ramírez",
   "institucion": "universidad_caribe_unicaribe",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  },
  {
   "nombre": "Bethy Linoska Díaz",
   "institucion": "universidad_caribe_unicaribe",
   "cargo": {},
   "correo": "",
   "fuente": "",
   "confirmado": false
  },
  {
   "nombre": "Elisa Elena González",
   "institucion": "universidad_caribe_unicaribe",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  },
  {
   "nombre": "Arianna Frencia",
   "institucion": "universidad_caribe_unicaribe",
   "cargo": {},
   "correo": "",
   "fuente": "coordinacion-2026-11-08",
   "confirmado": false
  }
 ],
 "produccion": [
  {
   "slug": "rosario-2026-apuntes-gestion-de-fondos",
   "tipo": "Nota de reflexión",
   "anio": 2026,
   "fecha": "2026-12-20",
   "titulo": "Apuntes sobre gestión de fondos y cooperación internacional en la educación superior",
   "autores": [
    "Suany Rosario"
   ],
   "autores_cita": [
    "Rosario, S."
   ],
   "institucion": "Universidad Autónoma de Santo Domingo (UASD)",
   "revista_evento": "",
   "idioma": "es",
   "temas": [
    "Gestión de la internacionalización",
    "Proyectos Erasmus+",
    "Alianzas y redes universitarias"
   ],
   "resumen": "Esta nota reúne los aportes captados por la autora durante el panel «Estrategias para la gestión de fondos y alianzas con el sector público y privado», en el marco del II Encuentro Internacional de RIUDICC (Ciudad de Guatemala, agosto de 2025). Trata las capacidades institucionales que necesitan las universidades, la preparación de propuestas y consorcios, la participación comunitaria y la inclusión, la evaluación de resultados con los criterios de la OCDE y la organización de la cooperación en programas de mediano y largo plazo.",
   "palabras_clave": [
    "gestión de fondos",
    "cooperación internacional",
    "alianzas universitarias",
    "unidades de internacionalización",
    "evaluación de proyectos",
    "sostenibilidad",
    "Erasmus+"
   ],
   "texto": "<p>En agosto de 2025 asistí, durante el II Encuentro Internacional de RIUDICC en Ciudad de Guatemala, al panel «Estrategias para la gestión de fondos y alianzas con el sector público y privado», que figura con ese título en el programa impreso. Los ponentes hablaron de las dificultades de las universidades para acceder a fondos de cooperación, de las capacidades que necesitan y de lo que ocurre con los proyectos cuando termina la financiación.</p><p>Este texto reúne las ideas que me parecieron más interesantes presentadas durante el panel. Donde expreso una opinión propia, lo indico.</p><h3>Capacidades institucionales</h3><p>Entre las dificultades que mencionaron estuvieron la desinformación, la falta de unidades de internacionalización con funciones claras, la inversión inicial que con frecuencia no está prevista para esas unidades y la ausencia de una visión de largo plazo. Describieron la desinformación así: quien quiere estudiar una maestría en Europa suele depender de que algún docente conozca el camino, en lugar de acudir a una oficina que lo oriente.</p><p>Distinguieron entre tener una oficina, una persona o un punto focal y contar con una unidad capaz de orientar y apoyar. Una unidad así necesita personal capacitado, recursos y una estructura administrativa que le permita coordinarse con las áreas académicas y de investigación. Entre sus tareas están difundir las convocatorias, orientar la formulación de propuestas, buscar socios y acompañar la ejecución de los proyectos.</p><p>En las universidades con centros en distintas regiones, esas funciones deben llegar también a esos centros. En el panel propusieron descentralizar la cooperación hacia ellos. Creo que eso ampliaría las oportunidades de quienes estudian e investigan fuera de las sedes centrales.</p><p>RIUDICC parte de una preocupación parecida: su objetivo es que estudiantes en situación de dificultad social y económica accedan a oportunidades internacionales (Comisión Europea, s. f.). Para eso, primero tienen que saber que esas oportunidades existen y a quién preguntar.</p><h3>Financiación y alianzas internacionales</h3><p>Los ponentes recomendaron conocer, antes de presentar una propuesta, los objetivos, las metas, los programas y la visión de cada financiador sobre la región. Advirtieron que el acceso a los fondos es cada vez más difícil y que eso obliga a formular propuestas más concretas.</p><p>Sobre los consorcios, explicaron que pocas organizaciones ganan solas y que lo que se evalúa es la complementariedad, es decir, qué aporta cada socio. Añadieron que presentarse como una organización capaz de hacerlo todo ya no funciona. También dijeron que, en Erasmus+, una propuesta no aprobada permite aprender y volver a presentarla mejorada al año siguiente.</p><p>RIUDICC es un proyecto de la acción de Desarrollo de Capacidades en Educación Superior (CBHE) de Erasmus+, en la convocatoria ERASMUS-EDU-2024-CBHE, y reúne a diez universidades de seis países (Comisión Europea, s. f.). La guía del programa para 2026 incluye entre los objetivos de esta acción fortalecer la gobernanza, la gestión y la internacionalización de las universidades, promover la educación inclusiva y fomentar la colaboración con la comunidad y la industria. También la vincula con la estrategia Global Gateway de la Unión Europea, que presentaron en el panel (Comisión Europea, 2025, pp. 314-315).</p><h3>Participación comunitaria e inclusión</h3><p>En los proyectos de desarrollo, plantearon que la participación de las comunidades es hoy una condición. La propuesta debe responder a una necesidad que la comunidad siente como propia. Señalaron que los donantes ya no aceptan una participación reducida a firmar listas de asistencia: esperan que la comunidad intervenga en la idea, en la propuesta, en la ejecución y en la auditoría.</p><p>También indicaron que la inclusión debe ser real y demostrable, y que no se reduce a construir rampas, colocar señalización o contar con más mujeres que hombres.</p><p>En movilidad académica, creo que esto supone partir de las barreras económicas, sociales, geográficas y administrativas que los propios estudiantes identifican, y diseñar las actividades desde ahí.</p><h3>Gestión financiera y evaluación de resultados</h3><p>Para ganar credibilidad ante un financiador sin depender de avales gubernamentales ni de rankings, mencionaron, entre otros elementos, un historial de ejecución bien documentado, con una contabilidad que permita demostrar capacidad. Explicaron que la eficiencia depende de alcanzar el resultado previsto, y que el gasto correcto, por sí solo, no la demuestra. Añadieron que el trabajo debe anclarse en el territorio, con personas que participan como actores y no como beneficiarias.</p><p>La OCDE recoge seis criterios de evaluación de uso extendido en la cooperación para el desarrollo: pertinencia, coherencia, eficacia, eficiencia, impacto y sostenibilidad (OCDE, 2021). Se aplican a estrategias, políticas, programas y proyectos. Me parecen útiles para llevar la idea anterior a la práctica, porque miran los resultados y su continuidad, además del uso de los recursos.</p><p>Me parece que ejecutar el presupuesto dentro de los plazos no basta para saber si un proyecto funcionó. También hay que saber qué capacidades se desarrollaron, qué necesidades se atendieron y qué resultados podrán mantenerse cuando termine la financiación.</p><h3>Planificación y sostenibilidad</h3><p>Una de las propuestas centrales del panel fue organizar la cooperación en programas institucionales de mediano y largo plazo, dentro de los cuales quepan varios proyectos, y construirlos junto con socios internacionales que compartan objetivos y temas. Según los ponentes, depender de proyectos aislados expone a las universidades a perder capacidad cuando termina la financiación.</p><p>Cuando pidieron una estrategia para asegurar fondos sostenibles durante diez años a una universidad latinoamericana, una de las respuestas partió de ver la universidad como eje del desarrollo de su territorio y propuso una cartera diversificada de fuentes de financiación y la articulación con el Estado y con el sector privado. También sugirieron apoyar la investigación y la financiación en los planes de mediano y largo plazo de cada institución.</p><p>Me llevo una idea: la gestión de fondos internacionales forma parte de la planificación de la universidad y no se atiende solo cuando aparece una convocatoria. Fortalecer la unidad de internacionalización, formar a su personal y dar continuidad a los programas son decisiones que cada institución puede incluir en su agenda.</p><p>RIUDICC tiene una duración de 24 meses (Comisión Europea, s. f.). La pregunta práctica es qué capacidades quedarán en las universidades cuando ese período termine.</p><h3>Referencias</h3><p>Comisión Europea. (s. f.). <i>Evaluation summary report: Proposal 101178033 (RIUDICC)</i> [Informe de evaluación]. Archivio Università degli Studi di Messina. <a href=\"https://archivio.unime.it/sites/default/files/VIII%20SA%2018.09.2024%20ESR_Progetto.pdf\">https://archivio.unime.it/sites/default/files/VIII%20SA%2018.09.2024%20ESR_Progetto.pdf</a></p><p>Comisión Europea. (2025). <i>Erasmus+ Programme Guide 2026</i> (versión 1). <a href=\"https://erasmus-plus.ec.europa.eu/sites/default/files/2025-11/programme-guide-2026_en.pdf\">https://erasmus-plus.ec.europa.eu/sites/default/files/2025-11/programme-guide-2026_en.pdf</a></p><p>OCDE. (2021). <i>Applying evaluation criteria thoughtfully</i>. OECD Publishing. <a href=\"https://doi.org/10.1787/543e84ed-en\">https://doi.org/10.1787/543e84ed-en</a></p>",
   "nota": "Nota: este texto parte de mi asistencia al panel y de las fuentes citadas.",
   "pdf": "docs/publicaciones/rosario-2026-apuntes-gestion-de-fondos.pdf",
   "permiso": true
  },
  {
   "slug": "madariaga-2026-perspectiva-chiapas",
   "tipo": "Nota de reflexión",
   "anio": 2026,
   "fecha": "2026-11-15",
   "titulo": "Perspectiva educativa en Chiapas, México, ante sectores vulnerables",
   "autores": [
    "Claudia Araceli Madariaga Aguilar"
   ],
   "autores_cita": [
    "Madariaga Aguilar, C. A."
   ],
   "institucion": "Universidad Politécnica de Chiapas (UPChiapas)",
   "revista_evento": "",
   "idioma": "es",
   "temas": [
    "Acceso a la educación superior",
    "Internacionalización inclusiva",
    "Movilidad internacional"
   ],
   "resumen": "Este ensayo examina el papel de las universidades del subsistema tecnológico de México en el acceso a la educación superior de los sectores vulnerables, a partir de la experiencia de la Universidad Politécnica de Chiapas (UPChiapas). Parte de los datos del informe Education at a Glance 2025 de la OCDE, según los cuales el origen familiar sigue condicionando quién llega a la educación superior: en 2023, solo el 26 % de los jóvenes adultos de familias con menor nivel educativo tenía una titulación superior, frente al 70 % de los de hogares con alto nivel educativo. Describe el Modelo Educativo de las Universidades del Subsistema Tecnológico (2024) y cómo la descentralización de las universidades politécnicas lleva la educación superior a comunidades marginadas y de difícil acceso. Presenta las funciones sustantivas de la UPChiapas, su vinculación con los sectores público, privado y social, y sus acciones de movilidad internacional: becas para estancias cortas en Estados Unidos y Canadá, la formación de jóvenes de Haití y proyectos en América Latina y Europa. Concluye que RIUDICC, con su formación especializada para estudiantes y docentes, se perfila como un vehículo para el desarrollo de las comunidades vulnerables y para el fomento de la interculturalidad.",
   "palabras_clave": [
    "educación superior",
    "sectores vulnerables",
    "universidades politécnicas",
    "subsistema tecnológico",
    "movilidad internacional",
    "internacionalización",
    "México"
   ],
   "texto": "<p>De acuerdo con el informe <i>Education at a Glance 2025</i> de la OCDE, que ofrece estadísticas nacionales comparables sobre el estado de la educación en todo el mundo, a pesar del crecimiento general en la obtención de títulos superiores, el origen familiar sigue influyendo notablemente en quiénes acceden a la educación superior. En 2023, solo el 26 % de los jóvenes adultos de familias con menor nivel educativo tenía una titulación superior, frente al 70 % de quienes provenían de hogares con un alto nivel educativo. Las barreras económicas y el escaso apoyo académico y social suelen frenar a los estudiantes desfavorecidos (OCDE, 2025).</p><p>Según el mismo informe, las bajas tasas de finalización de la educación superior también socavan el retorno de la inversión pública, agravan la escasez de competencias y limitan el acceso a oportunidades. Por ello, sería de gran ayuda fortalecer la preparación académica y diseñar programas de educación superior con secuencias de cursos claramente definidas y medidas de apoyo para quienes corren el riesgo de quedarse atrás.</p><p>México tiene diversos sistemas educativos en el nivel superior. En esta ocasión nos vamos a centrar en el Modelo Educativo de las Universidades del Subsistema Tecnológico, implementado a partir de 2024, que tiene como ejes rectores la equidad, el desarrollo, la productividad y el bienestar social, y que privilegia el aprendizaje a través de competencias profesionales (DGUTyP, 2024). Sin embargo, es necesario fortalecer su pertinencia, impulsando el desarrollo humano integral del estudiante, con pensamiento crítico, y su participación en el fortalecimiento del tejido social.</p><p>El propósito de este subsistema es responder a las necesidades de la población, enfrentando los avances tecnológicos y científicos con una educación innovadora. Con esta descentralización de los servicios de educación superior se brinda acceso a las comunidades marginadas, ya que las universidades politécnicas en México se encuentran en zonas de difícil acceso. Esto es un reto y, a la vez, un área de oportunidad, porque estas universidades han llegado a pequeñas comunidades donde no se imaginaba que podía llegar una universidad. Son también un detonador económico para el lugar y un espacio donde se fortalece el vínculo social, por el impacto que tienen en las comunidades que las rodean.</p><p>[[figura-1]]</p><p>La Universidad Politécnica de Chiapas cumple las funciones sustantivas de docencia, investigación y desarrollo tecnológico, además de la extensión universitaria. Esta última se orienta a promover la innovación científica y a incrementar la sensibilidad social hacia la tecnología. La educación continua, por su parte, se encauza a la capacitación para el trabajo y al fomento de la cultura tecnológica en la entidad y la región, al fortalecimiento de la vinculación entre la escuela y las unidades económicas, y al fomento de la investigación vinculada con las necesidades de los sectores productivos de bienes y servicios.</p><p>La vinculación con los sectores público, privado y social ha sido un eje común necesario para mantener la pertinencia de los programas educativos y atender eficientemente la demanda de educación superior del país: optimiza recursos, ofrece oportunidades de movilidad nacional e internacional a las y los estudiantes y atiende los requerimientos de los sectores productivos y sociales, a fin de impulsar su desarrollo y la innovación de productos y servicios.</p><p>Por ello, en materia de internacionalización, la Universidad ha realizado diversas acciones que han sido punta de lanza para impulsar la movilidad internacional. Un caso concreto es el apoyo del Gobierno federal de México, a través de la Secretaría de Educación Pública, que benefició a 100 alumnos con becas para una estancia corta en Estados Unidos y Canadá. Otro es la oportunidad de recibir a tres jóvenes de Haití, que obtuvieron su título universitario en Ingeniería Agroindustrial. Además, gracias a los vínculos que establecen los docentes, que son pieza clave, otros jóvenes han tenido la oportunidad cultural, educativa y recreativa de desarrollar proyectos en otros países de América Latina y Europa.</p><p>En este caminar internacional, la Red Internacional de Universidades para el Desarrollo Inclusivo y el Intercambio Científico y Cultural (RIUDICC) ha significado un impulso para la comunidad universitaria de la UPChiapas. Ha intervenido de manera favorable en la formación de los alumnos con cursos especializados, con contenidos de las mejores universidades y empresas líderes a nivel global, que hoy son una realidad para los estudiantes de la Universidad Politécnica de Chiapas y también para los docentes. Es de vital importancia la capacitación permanente, que forme y actualice constantemente a los profesores, con un liderazgo de visión compartida orientado hacia el conocimiento.</p><p>Sin duda, RIUDICC apuesta por la formación internacional y se perfila como un potente vehículo para el desarrollo de las comunidades vulnerables. Establecer nuevos vínculos académicos permite reducir la brecha en el intercambio cultural y fomentar la interculturalidad.</p><h3>Referencias</h3><ul><li>Aguilar, V. (2019). Modelos educativos en el nivel superior en México: factores que favorecen y obstaculizan su implementación. <i>Atenas</i>, 3(47), 18–33.</li><li>Dirección General de Universidades Tecnológicas y Politécnicas [DGUTyP]. (2024). <i>Nuevo Modelo Educativo de las Universidades del Subsistema Tecnológico</i> [documento PDF].</li><li>OCDE. (2025). <i>Education at a Glance 2025: OECD Indicators</i>. OECD Publishing. <a href=\"https://doi.org/10.1787/1c0d9c79-en\">https://doi.org/10.1787/1c0d9c79-en</a></li><li>Secretaría de Educación Pública [SEP]. (2025). <i>Tasa bruta de cobertura por entidad federativa, ciclo escolar 2023-2024</i>. Subsecretaría de Educación Superior. <a href=\"https://educacionsuperior.sep.gob.mx/sites/default/files/2025-03/TasaBrutaCobertura2023_2024.pdf\">https://educacionsuperior.sep.gob.mx/sites/default/files/2025-03/TasaBrutaCobertura2023_2024.pdf</a></li></ul>",
   "figuras": [
    {
     "src": "img/publicaciones/madariaga-2026-cobertura-chiapas.png",
     "alt": "Gráfico de barras horizontales con la tasa bruta de cobertura de educación superior de las 32 entidades de México en 2023-2024. Chiapas aparece resaltada, con la cifra más baja, 20.5 %; la media nacional es 43.8 % y Ciudad de México la más alta, 125.7 %.",
     "pie": "Figura 1. Tasa bruta de cobertura de educación superior por entidad federativa, ciclo escolar 2023-2024. Chiapas tiene la cobertura más baja del país (20.5 %), frente a una media nacional de 43.8 %. Fuente: elaboración propia con datos de la SEP (2025)."
    }
   ],
   "pdf": "docs/publicaciones/madariaga-2026-perspectiva-chiapas.pdf",
   "permiso": true
  },
  {
   "slug": "ruiz-salgado-2026-comunicacion-inclusiva",
   "tipo": "Conferencia",
   "anio": 2026,
   "fecha": "2026-10-28",
   "titulo": "La importancia de la comunicación inclusiva en los procesos de internacionalización: la experiencia de la Universidad Complutense de Madrid",
   "autores": [
    "José Antonio Ruiz San Román",
    "Carmen Salgado Santamaría"
   ],
   "autores_cita": [
    "Ruiz San Román, J. A.",
    "Salgado Santamaría, C."
   ],
   "institucion": "Universidad Complutense de Madrid (UCM)",
   "revista_evento": "Jornadas RIUDICC, 28 de octubre de 2026",
   "idioma": "es",
   "temas": [
    "Internacionalización inclusiva",
    "Comunicación",
    "Prácticas y empleabilidad"
   ],
   "resumen": "Esta conferencia, presentada desde la experiencia de la Universidad Complutense de Madrid, reflexiona sobre qué significa una internacionalización inclusiva. José Antonio Ruiz San Román sostiene que la internacionalización no es un privilegio ni una guinda decorativa, sino parte de la formación que deben dar las universidades. Señala que los obstáculos económicos, culturales y burocráticos pesan más sobre las poblaciones vulnerables, y propone valorar los pequeños pasos, sostener alianzas estables entre instituciones diferentes, remover los recelos institucionales, comunicar las convocatorias con transparencia y mantener el esfuerzo con resiliencia, constancia y compromiso institucional. Carmen Salgado Santamaría propone que la red pase de la cooperación a un eje de trabajo universidad–empresa–sociedad. A partir de la experiencia de la Oficina de Prácticas y Empleo y de Compluemprende, señala que internacionalización y prácticas funcionan hoy como mundos separados, y plantea las prácticas internacionales y el emprendimiento como vías para la empleabilidad y para dar las mismas oportunidades a todos los estudiantes.",
   "palabras_clave": [
    "internacionalización inclusiva",
    "comunicación inclusiva",
    "poblaciones vulnerables",
    "alianzas universitarias",
    "prácticas internacionales",
    "emprendimiento",
    "empleabilidad"
   ],
   "texto": "<h3>José Antonio Ruiz San Román</h3><p>Cuando hablamos de inclusión, nos referimos a una palabra muy amplia, que abarca una gran variedad de personas, con todo tipo de minorías, discapacidades y dificultades, y que, en un sentido amplio, puede entenderse también como la vinculación con el entorno. Pero antes quisiera destacar algunos elementos.</p><p>En primer lugar, subrayaría —lo hemos hablado muchas veces— que no debemos considerar la internacionalización como un privilegio, como una guinda decorativa. La internacionalización es parte de la formación que tenemos que dar en las universidades, porque supone abrirse a los demás, a la diferencia, a otras miradas. Y eso no es una guinda: es una necesidad. Sé que hablo ante convencidos, pero creo que estos argumentos tenemos que repetírnoslos unos a otros.</p><p>En segundo lugar, la inclusión: cuando pensamos en poblaciones con dificultades, los obstáculos aumentan. Aquí se ha señalado repetidamente que existen obstáculos económicos: imaginemos lo que suponen para una población vulnerable. Existen obstáculos culturales, que pesan todavía más sobre esa población. Y existen obstáculos burocráticos: si quienes estamos aquí, que somos especialistas y conocemos nuestras instituciones desde dentro desde hace muchos años, nos hemos encontrado con problemas burocráticos, cuánto más las poblaciones vulnerables o las de nuestro entorno. Ese es un gran obstáculo para una internacionalización inclusiva.</p><p>Creo, además, que una internacionalización inclusiva requiere valorar los pequeños pasos. Sin pretender ser demasiado eurocéntrico, me parece interesante el paradigma de los fundadores de la Unión Europea: parecía imposible creer que jóvenes franceses y alemanes que habían estado disparándose unos a otros estarían hoy pensando dónde hacer su Erasmus.</p><p>Está también la experiencia Erasmus, como esfuerzo de inclusión, y su seguimiento. Creo que lo que podemos hacer es jalar —permítanme este mexicanismo—, jalar. Toda la experiencia Erasmus es muy importante, además, porque, aunque quizá no todos lo crean, Madrid se dedica sistemáticamente, en Europa, a tirar hacia América Latina. Que la cooperación internacional incluya a los países y pueblos hermanos de América Latina y el Caribe es también, a mi juicio, una línea de inclusión.</p><p>Otra experiencia que me parece interesante son las alianzas, como esta. La Unión Europea está fomentando alianzas estables, y por eso creo que tenemos una oportunidad; esto también es una fórmula de inclusión. Las alianzas estables no son necesariamente alianzas cómodas, porque somos diferentes. Lo cómodo es establecerlas con universidades fuertes, con experiencia y recorrido. Pero la inclusión es también inclusión institucional: si una institución es fuerte, es bueno que tenga a su lado, contando siempre con ella y con sus debilidades, a una institución con más carencias, menos experiencia y más debilidades.</p><p>Pienso también en los recelos institucionales. Quienes trabajamos en el ámbito internacional tenemos que remover los recelos institucionales, que a veces son regionales o nacionales: «¿Cómo vamos a trabajar nosotros con tal país o con tal región?». Esos recelos son importantes, y removerlos también es inclusión; también es abrir mentes.</p><p>Un último punto —podría mencionar algunos más, pero no los desarrollaré— es la transparencia. Quienes trabajamos en internacionalización tenemos fama de no hacer nada: hacemos viajes, mandamos fotos… Por eso insisto en que se publiquen fotos trabajando. Pero, sobre todo, tenemos que ser transparentes. RIUDICC tiene que decir: «Esta es una convocatoria abierta. Tú puedes beneficiarte de esta formación que ofrece RIUDICC». Una convocatoria abierta y transparente, a la que pueden optar no solo estudiantes, sino también profesorado, investigadores y personal, porque es muy positivo que el personal administrativo se implique, como se ve aquí en la sala. Esa transparencia también es inclusión; es una inclusión natural. Un sistema, un portal que comunique las oportunidades, también es inclusión. La inclusión va mucho más allá.</p><p>Por último, en cuanto al fomento de la internacionalización, hay palabras que a veces no me gustan mucho. Hay cosas que salen mal; ante ello, resiliencia: volver a empezar. Hay cosas que parecen no dar fruto; ante ello, constancia: seguir insistiendo. Y, finalmente, el esfuerzo institucional: la vinculación tiene que ser institucional, por encima de las personas, que vamos, volvemos y pasamos.</p><p>Esta es, al menos, una reflexión que sé que ustedes conocen, pero quería darle forma a lo que significa una internacionalización inclusiva.</p><h3>Carmen Salgado Santamaría</h3><p>Pensando ya en una segunda fase, un RIUDICC 2.0, creo que, después de ver todo el trabajo desarrollado, no se puede desperdiciar. Cuando se crea una red, no solo de países, sino de universidades y de personas, hay que aprovecharla, porque de ella surgirán muchas sinergias. Ya que se ha logrado esta unión entre todas las personas que forman parte de este proyecto, lo más importante es aprovecharla y decir «vamos a continuar»; y, ya que tenemos esta sinergia, avanzar en ella.</p><p>En ese sentido, desde la experiencia de la Complutense, quería traerles una propuesta: pasar del análisis a lo que tenemos que hacer con todo lo aprendido y a cómo llevarlo a la práctica en un nuevo proyecto. Espero que todos puedan evaluarla y que podamos colaborar.</p><p>Me quedé con la idea de la importancia que tienen la universidad, la empresa y la sociedad. Desde ese eje, considero muy importante aprovechar las experiencias de inclusión desarrolladas entre las universidades latinoamericanas y las dos europeas, de Italia y España. Creo que es el momento de transferir ese conocimiento y de pasar de la cooperación a lo que, insisto, considero un eje de trabajo fundamental: universidad, empresa y sociedad.</p><p>La propuesta es evolucionar desde el análisis de lo que hemos hecho en las políticas universitarias de inclusión y su impacto en la sociedad hacia un modelo de colaboración en el que las empresas participen activamente en la construcción de entornos laborales más inclusivos, accesibles y equitativos. Es una idea en la que ya venimos trabajando y que creo que puede materializarse bien en este proyecto.</p><p>¿Qué tenemos que hacer? Aprovechar toda esta experiencia, este conocimiento y las redes ya construidas para generar nuevas alianzas con otras universidades y aplicar estos resultados al tejido productivo. Porque, al final, no olvidemos que nuestros estudiantes, una vez formados, después de haber viajado y realizado sus intercambios, tienen que incorporarse al mercado laboral. Ese es el objetivo básico de nuestra labor: formamos, trabajamos e investigamos. Si somos capaces de trasladar todo ese conocimiento y hacer partícipes a las instituciones y organizaciones, daremos un paso mucho más relevante, porque facilitaremos el camino de los estudiantes hacia su futuro laboral.</p><p>En la Complutense creemos en esto, y quisiera compartir brevemente una experiencia. Igual que tenemos oficinas de relaciones internacionales, tenemos oficinas de prácticas. La Complutense cuenta con una gran oficina de prácticas, que gestiona sus 26 facultades. Todo está automatizado y sistematizado: tenemos perfiles de usuario, de gestor y de empresa, y todo funciona muy bien a través de una aplicación. La oficina se llama OPE, Oficina de Prácticas y Empleo, y la aplicación, GIPE, Gestión Integral de Prácticas Externas.</p><p>Sin embargo, desde el ámbito de la internacionalización, observo una carencia: no hemos sido capaces de pensar en cómo canalizar de la forma más sencilla posible las prácticas internacionales —de las que todos recibimos ofertas— para que lleguen a todo el mundo. En cada facultad nos esforzamos por difundir la información que llega, para que nuestros estudiantes vean las oportunidades que se abren, tanto en empresas españolas con delegaciones en el extranjero como en empresas extranjeras que quieren nutrirse de nuestros estudiantes.</p><p>Por eso creo que, pese a los muchos esfuerzos, todavía no hemos logrado crear esa oficina de prácticas internacionales, o al menos un apartado en nuestra OPE, que dé cabida y transparencia a estas oportunidades, para que todos los estudiantes de la Complutense puedan acceder a ellas desde esta aplicación, con la que ya estamos muy familiarizados, vinculándola también a nuestros convenios internacionales, de modo que la estancia no sea solo para estudiar, sino también para trabajar.</p><p>Contamos con empresas e instituciones con las que la colaboración ya funciona muy bien. Bastaría con decirles: «Vamos a extrapolarlo y a crear un marco más amplio con Latinoamérica», y no tendríamos ninguna dificultad. Pero hasta ahora no lo hemos hecho, y creo que tenemos que dar ese paso. Todo ello apunta a la importancia que concedemos a la empleabilidad de los estudiantes que se han formado en estas universidades y que deben prestar un servicio al tejido productivo y a la sociedad, porque toda esa formación hay que trasladarla a las mejores empresas.</p><p>Tenemos muy buenos convenios de prácticas para estudiantes de todas las nacionalidades —por supuesto, también españoles—, para realizar prácticas curriculares o extracurriculares, que son distintas, en empresas como la Agencia EFE, que, como saben, tiene aquí, en Latinoamérica, casi su rama más importante del mundo. Hablo del periodismo porque es el ámbito que mejor conozco; en nuestra facultad tenemos Periodismo, Comunicación Audiovisual y Publicidad, y en los tres ámbitos hay otras empresas con las que podríamos hacer lo mismo.</p><p>Con frecuencia, estas entidades me dicen: «Carmen, por favor, mándanos alumnos». También tenemos muchos alumnos latinoamericanos que primero cursan la maestría con nosotros y después realizan las prácticas, porque estas empresas quieren enviarlos a sus delegaciones. Y no es la primera vez que estudiantes formados en nuestra facultad han terminado aquí como responsables en la Agencia EFE, por ejemplo.</p><p>Lo mismo ocurre con otras instituciones, como Casa de América, con la que mantenemos una relación muy estrecha, con alumnos tanto españoles como de cualquier nacionalidad. Nos dicen lo mismo: «Queremos conocer a esos estudiantes, porque nos interesa todo el valor que pueden aportar».</p><p>Por eso consideramos tan importante ser capaces de difundir y dar a conocer estas oportunidades, y por eso es importante el tablón de convocatorias. A veces son becas de un año; otras, tres meses de prácticas. Pero son una forma de empezar, para luego continuar.</p><p>Por la misma razón, es importante dar a conocer la oficina de prácticas y que exista un vínculo muy estrecho que hoy no tenemos. Funcionamos en mundos separados: por un lado, la internacionalización; por otro, las prácticas. Y las pocas prácticas internacionales que logramos ofrecer están dando resultados impresionantes, aunque ni siquiera tenemos datos. Lo veo como un piloto que queríamos impulsar desde esta experiencia.</p><p>Esto no solo está relacionado con una oficina de prácticas, sino también con el emprendimiento. Creemos mucho en él: consideramos que es una parte muy importante para que los estudiantes encuentren su camino, y también está relacionado con nuestro objetivo de internacionalización, porque muchos de ellos no quieren emprender solo en el ámbito, tan reducido, de España: quieren emprender en la Unión Europea y quieren emprender aquí. Tenemos que abrir también esas puertas.</p><p>Esa iniciativa en la Complutense se llama Compluemprende: la oficina que da servicio a toda la comunidad universitaria —profesorado, PAS y estudiantes— y que informa y crea espacios de emprendimiento para que los alumnos puedan desarrollar sus propias empresas e ideas. Además, en las facultades hay preincubadoras de emprendimiento; la de nuestra Facultad de Ciencias de la Información se llama Metamorphosis. Ha dado resultados muy positivos: el año pasado recibió un premio gracias al proyecto de una alumna con una idea muy clara: que todos los estudiantes, al menos de la Complutense, tuvieran acceso a todas las convocatorias de la Unión Europea, de todo tipo de proyectos, para el trabajo y para la internacionalización.</p><p>Quiero poner en valor que la pata del emprendimiento, sumada a la de universidad, empresa y sociedad, puede generar en conjunto muy buenas soluciones para toda nuestra comunidad educativa. Creemos en esto, y yo estoy apostando por ello. Trabajamos continuamente para que la OPE, el emprendimiento y nuestro trabajo en internacionalización estén llenos de oportunidades al alcance de nuestros alumnos.</p><p>A partir de este proyecto hemos comprobado que los alumnos ya no están perdidos como antes. Ahora saben a dónde dirigirse y qué pueden encontrar; todo está bien catalogado y bien explicado, y no ocurre lo habitual: que de las convocatorias se enteran uno, dos o ninguno. Porque, cuando eso ocurre, no estamos dando las mismas oportunidades a todas las personas.</p><p>Si somos capaces de unir el emprendimiento, la participación de las empresas y nuestras capacidades en el ámbito internacional, habremos logrado avanzar.</p>",
   "nota": "Nota editorial: transcripción editada de la conferencia, con ligeros ajustes de estilo para su lectura. Se conservan las ideas y expresiones de los ponentes; se han eliminado repeticiones y frases incompletas propias de la oralidad, así como las presentaciones, los agradecimientos y las menciones personales.",
   "pdf": "docs/publicaciones/ruiz-salgado-2026-comunicacion-inclusiva.pdf",
   "permiso": true
  },
  {
   "slug": "rosario-2026-la-persona",
   "tipo": "Ponencia",
   "anio": 2026,
   "fecha": "2026-07-20",
   "titulo": "La persona: el seguimiento como sostén de la internacionalización universitaria",
   "autores": [
    "Suany Rosario"
   ],
   "autores_cita": [
    "Rosario, S."
   ],
   "institucion": "Universidad Autónoma de Santo Domingo (UASD)",
   "revista_evento": "Jornada RIUDICC, 20 de julio de 2026",
   "idioma": "es",
   "temas": [
    "Gestión de la internacionalización",
    "Proyectos Erasmus+"
   ],
   "resumen": "Esta reflexión parte de una experiencia de gestión universitaria para preguntarse quién sostiene la internacionalización en una universidad. Arranca con dos conversaciones: una en la que la autora es presentada como «la persona», el contacto que siempre responde y da seguimiento, y otra en la que una responsable de relaciones internacionales compara los convenios y las movilidades con un niño pequeño al que hay que cuidar. Luego relata el caso de un proyecto Jean Monnet, del programa Erasmus+, llamado aquí «Proyecto X», que llegó a la universidad por una conversación casual, se asignó a una facultad alejada de su tema, la gobernanza de la inteligencia artificial, y estuvo a punto de perderse al quedar sin un responsable. Su recuperación, gracias a la revisión de la plataforma del proyecto, la implicación de las autoridades y el restablecimiento del contacto con el coordinador, deja tres aprendizajes: un proyecto internacional pertenece a la universidad y no a una facultad, un investigador o una oficina; los proyectos no se sostienen solos; y hay una gran diferencia entre hablar de internacionalización y sostenerla.",
   "palabras_clave": [
    "internacionalización universitaria",
    "gestión de proyectos internacionales",
    "seguimiento institucional",
    "Erasmus+",
    "Jean Monnet",
    "cooperación académica"
   ],
   "texto": "<p>Además de mi labor docente, desde la Vicerrectoría de Investigación y Postgrado de mi universidad me ha tocado dar seguimiento a convenios, proyectos y movilidades, que son hilos de la internacionalización. Este texto recoge esa experiencia a partir de un proyecto Jean Monnet, al que llamaré «Proyecto X», y de dos conversaciones que ayudan a entenderla.</p><p>La primera tuvo lugar en una actividad en una embajada. Una representante de una agencia de cooperación educativa, con quien había colaborado en unas charlas, me presentó ante un grupo de personas como «la persona». La reacción de los presentes fue de reconocimiento inmediato, y yo me pregunté a qué se referían. Luego entendí que «la persona» es ese contacto al que se puede llamar y que siempre responde; que da seguimiento, consigue una firma y está pendiente de colaborar aunque el asunto no pertenezca a su área.</p><p>La segunda conversación fue con una responsable de relaciones internacionales de una universidad italiana, después de un largo proceso para formalizar un convenio entre nuestras instituciones. Su reflexión fue que las autoridades deberían entender que un convenio o una movilidad son como un niño pequeño, al que hay que cuidar para que pueda salir adelante.</p><p>Mi universidad cuenta con una dirección de cooperación y relaciones internacionales. En cuanto a la investigación, además de la vicerrectoría, tiene una dirección general de investigaciones y, a su vez, cada facultad dispone de direcciones de investigación, laboratorios e institutos.</p><p>Surge entonces una pregunta: cuando a una universidad como la nuestra llega un proyecto de investigación internacional, ¿quién es responsable de darle seguimiento? ¿El investigador, la facultad, la oficina de relaciones internacionales, la dirección de investigaciones, la rectoría? ¿Todos?</p><p>Las oportunidades de colaboración pueden surgir por distintas vías. A veces nacen de una convocatoria; otras veces, de una manera más sencilla: un profesor asiste a un congreso y conoce a un colega, tiene un amigo que trabaja en una universidad extranjera o, simplemente, la oportunidad surge de una conversación con un extraño.</p><p>El Proyecto X llegó a mi universidad precisamente así, a través de una conversación entre dos extraños. En una exposición sobre transformación digital, un profesor de una universidad técnica alemana conoció a un joven empresario que hablaba sobre transformación digital en nuestro país, y lo invitó a participar en un proyecto Erasmus+.</p><p>El joven llevó la propuesta a la universidad presentándola como un proyecto sobre «el uso de la inteligencia artificial en nuestro país», por lo que se decidió vincularlo a la Facultad de Ciencias. Sin embargo, el proyecto no trataba específicamente de inteligencia artificial, sino de gobernanza y políticas públicas en su uso. El tema central era la gobernanza, un campo alejado del perfil de los investigadores de ciencias.</p><p>A este reto se sumaron los aspectos administrativos: identificar al LEAR (representante legal de la institución ante la Comisión Europea), activar el código PIC (código de identificación del participante), gestionar la contratación del investigador externo, dar seguimiento a los fondos y dar seguimiento a la participación en los paquetes de trabajo.</p><p>Más adelante se incorporó al equipo otra persona de la Facultad de Ciencias. En ese momento opté por concentrarme en RIUDICC y dejar el Proyecto X en manos de su equipo.</p><p>Mientras RIUDICC avanzaba, al regresar de la reunión del proyecto en Guatemala, me interesé por saber cómo iba el Proyecto X. Supe entonces que había quedado sin un responsable y que nuestra participación estaba en riesgo. Me enteré por casualidad, y justo a tiempo.</p><p>Lo primero que hice fue entrar en la plataforma del proyecto y revisar el historial de comunicación. Efectivamente, el coordinador ya estaba consultando cómo proceder con nuestra participación. Conversé entonces con las autoridades de mi universidad, que se implicaron de inmediato para buscar soluciones y designar un nuevo equipo de investigadores.</p><p>Lo más importante era restablecer el contacto con el coordinador. Le explicamos la situación y nuestro interés en continuar. Su respuesta fue atenta y clara: les interesaba que siguiéramos como socios, con el compromiso de una participación activa.</p><p>Nos comprometimos como universidad. De manera particular, di mi palabra y, aunque no pertenezco al área de Informática ni de Políticas, ni era la persona a cargo, comencé a participar activamente en las reuniones para garantizar que nuestra universidad tuviera presencia.</p><p>Esta experiencia me dejó tres aprendizajes. El primero, que un proyecto internacional no pertenece a una facultad, ni a un investigador, ni a una oficina: pertenece a la universidad. El segundo, que los proyectos no se sostienen solos; alguien tiene que estar ahí. Y el tercero, que hay una gran diferencia entre hablar de internacionalización y sostener la internacionalización.</p><p>Allí donde una universidad todavía no tiene una estructura para dar seguimiento a estos aspectos, pienso que cada uno de nosotros puede decidir ser «la persona».</p><p>Porque, al final, detrás de cada movilidad, de cada convenio y de cada proyecto, siempre hay una persona. La persona que responde, la persona que conecta, la persona que pregunta qué pasó, la persona que no permite que una oportunidad se pierda. Y la persona que cuida cada movilidad, cada convenio, cada proyecto, como si fuera un niño pequeño.</p>",
   "nota": "Nota editorial: reflexión adaptada de la ponencia a un estilo narrativo, conservando las ideas y expresiones de la autora. Se han omitido los nombres de las instituciones y personas mencionadas.",
   "pdf": "docs/publicaciones/rosario-2026-la-persona.pdf",
   "permiso": true
  },
  {
   "slug": "rojas-orantes-2026-internacionalizacion-unicach",
   "tipo": "Nota de reflexión",
   "anio": 2026,
   "fecha": "2026-11-18",
   "titulo": "Internacionalización de la educación superior desde los confines de México: experiencias, retos y perspectivas de la Universidad Autónoma de Ciencias y Artes de Chiapas",
   "autores": [
    "Hugo Saúl Rojas-Pérez",
    "Carolina Orantes-García"
   ],
   "autores_cita": [
    "Rojas-Pérez, H. S.",
    "Orantes-García, C."
   ],
   "institucion": "Universidad de Ciencias y Artes de Chiapas (UNICACH)",
   "revista_evento": "",
   "idioma": "es",
   "temas": [
    "Internacionalización inclusiva",
    "Movilidad académica",
    "Interculturalidad"
   ],
   "resumen": "La internacionalización de la educación superior constituye una oportunidad para fortalecer la formación académica, la cooperación científica y el intercambio intercultural. Sin embargo, su implementación en universidades públicas de regiones con profundas desigualdades socioeconómicas enfrenta desafíos particulares. Esta nota reflexiona sobre la experiencia de la Universidad de Ciencias y Artes de Chiapas (UNICACH), México, en el marco de su participación en el proyecto Erasmus+ RIUDICC. Se analizan las barreras económicas, lingüísticas y administrativas que limitan la movilidad académica, así como los avances institucionales para ampliar las oportunidades de cooperación internacional. Se destaca la importancia de reconocer los conocimientos locales, la diversidad biocultural y la interculturalidad como aportaciones al diálogo académico global. Finalmente, se plantea la necesidad de fortalecer la gestión institucional y promover una internacionalización inclusiva, horizontal y socialmente pertinente, que contribuya a reducir desigualdades y ampliar las oportunidades educativas de estudiantes y académicos.",
   "palabras_clave": [
    "internacionalización universitaria",
    "educación superior",
    "inclusión social",
    "movilidad académica",
    "interculturalidad",
    "Chiapas"
   ],
   "texto": "<h3>La universidad pública en el contexto chiapaneco</h3><p>Para describir la universidad pública en México —y en particular en el estado de Chiapas, ubicado en los confines del territorio nacional—, consideramos necesario iniciar contextualizando nuestra realidad socioeconómica. De acuerdo con la fuente periodística citada para 2025, aproximadamente el 66 % de la población chiapaneca se encontraba en situación de pobreza multidimensional, entendida no solo como la falta de ingresos, sino como la carencia de recursos básicos para la sobrevivencia, frente a un promedio nacional del 29.6 % (Chiapas Paralelo, 2025).</p><p>En los últimos veinticinco años, movimientos sociales como el levantamiento zapatista y los acuerdos de colaboración del gobierno estatal con organismos internacionales —tales como la Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura (UNESCO) y el Programa de las Naciones Unidas para el Desarrollo (PNUD)— han propiciado cambios positivos. Entre estos avances destacamos el reconocimiento social de la pluriculturalidad étnica, la preservación de áreas naturales protegidas, el aumento de clínicas comunitarias y el incremento de la matrícula universitaria. No obstante, reconocemos que la sociedad chiapaneca sigue siendo profundamente desigual.</p><p>En este sentido, abordar lo que significa la universidad pública en Chiapas implica hablar de sueños, esfuerzos y oportunidades: un espacio donde la educación superior representa mucho más que la posibilidad de obtener un título profesional. Para numerosas familias, el hecho de que uno de sus integrantes egrese de la universidad sigue representando una expectativa aspiracional para transformar su historia y superar la condición social de las generaciones pasadas.</p><p>Durante décadas, jóvenes de comunidades indígenas y rurales han tenido que recorrer grandes distancias para acceder a la formación universitaria. Algunos abandonan temporalmente sus hogares, otros aprenden a desenvolverse en ciudades desconocidas y muchos enfrentan el desafío de estudiar en una lengua distinta a su lengua materna. Chiapas se distingue por su diversidad lingüística, cultural y biológica, cuya riqueza contrasta con las barreras estructurales de acceso a la educación superior (Gobierno del Estado de Chiapas, s.f.).</p><p>Bajo este panorama, consideramos que las universidades públicas en Chiapas cumplimos una función que va más allá de la enseñanza: somos espacios de encuentro entre culturas, territorios y formas de comprender el mundo. Sin embargo, también debemos comenzar por reconocer nuestras limitaciones y preguntarnos si realmente estamos respondiendo a las necesidades de quienes más nos requieren.</p><h3>Movilidad académica, localismos e internacionalización</h3><p>Uno de nuestros principales desafíos institucionales ha sido impulsar la movilidad de estudiantes y académicos a nivel nacional a través del Programa Delfín. Este proyecto interinstitucional, iniciado por la Universidad Autónoma de Nayarit en 1995, busca fomentar una cultura científica y tecnológica mediante estancias cortas de investigación en universidades mexicanas, apoyadas con becas básicas para estudiantes y la dirección de tesis de los académicos participantes (Programa Delfín, s.f.).</p><p>Con esta iniciativa buscamos fomentar la salida de nuestros estudiantes hacia otros centros educativos para que adquieran habilidades y conocimientos difíciles de obtener a nivel local. Este programa ha representado para nosotros una experiencia positiva para derribar localismos académicos y elevar la calidad educativa de nuestra comunidad.</p><p>Tal como señaló uno de nosotros, Hugo Saúl Rojas Pérez, durante su reciente participación en el III Encuentro Internacional Universitario de Internacionalización, organizado por el proyecto Erasmus+ CBHE «RIUDICC» en octubre de 2026 en Cuenca, Ecuador: «La primera disparidad que estamos venciendo en materia de movilidad académica es equipararnos con el resto de las universidades mexicanas». Según la estimación institucional expuesta en el encuentro, la Universidad de Ciencias y Artes de Chiapas cuenta con una matrícula cercana a 10,000 estudiantes y puede considerarse una comunidad pequeña en comparación con otras universidades públicas del país. La expectativa habitual de nuestro alumnado es realizar una estancia académica o equivalencia de materias en una universidad fuera de Chiapas que ofrezca mejores oportunidades; es decir, proyectan su futuro dentro del mismo país. Han sido contados con los dedos —a excepción de algunos colegas y estudiantes de áreas de investigación en biología y artes— quienes se visualizan fuera de México.</p><p>Para gran parte de nuestra comunidad, intentar concebirse en el extranjero parece un sueño poco fundamentado. Sin embargo, más allá de pensar que el localismo o el nacionalismo constituyen el único obstáculo en la mentalidad de estudiantes y académicos, debemos considerar el peso de la amplia oferta educativa nacional con mejores condiciones a la nuestra y, sobre todo, las carencias económicas que impiden proyectarse hacia el exterior.</p><p>Nuestro reto radica en concebir las oportunidades que hoy se nos presentan —por ejemplo, como miembros de la Red Internacional de Universidades para el Desarrollo Inclusivo y el Intercambio Científico y Cultural (RIUDICC)— como un espacio de transformación. Estamos convencidos de que las capacidades generadas a partir de una experiencia académica internacional abren mayores oportunidades para reconectar lo local con lo global.</p><p>Recapitulando, no proponemos deificar los localismos ni encerrarnos en un etnocentrismo absurdo, pero tampoco buscamos incorporarnos acríticamente a la visión del modelo universitario global desde un enfoque festivo que invalide los conocimientos locales frente a lo extranjero. Desde nuestra perspectiva, se trata de practicar la «glocalización» (Robertson, 1995). Es decir, buscamos que la capacitación y la adquisición de conocimientos mediante un programa universitario fuera del ámbito nacional enriquezcan y amplíen la mirada local para que esta permanezca y se transforme, pues la cultura —ya sea universitaria o propia de un grupo social— se transforma constantemente y nunca permanece estática.</p><p>Creemos, desde la UNICACH, que las universidades americanas que formamos parte de la red no debemos concebir la internacionalización como un proyecto vertical y unidireccional, donde vamos a las universidades europeas a aprender y replicar en nuestras regiones \"las luces de Occidente\", cual si se tratara de misioneros del siglo XVI, sino también desarrollar proyectos horizontales, donde nuestros conocimientos sobre sustentabilidad, biodiversidad y procesos interculturales basados en nuestras herencias indígenas y negras puedan ser captados y comprendidos para la transformación de otros países.</p><h3>Gestión institucional y desafíos hacia el futuro</h3><p>Uno de los avances más significativos que nos ha traído formar parte de esta red es la consolidación de una oficina de internacionalización más estructurada. Si bien ya contábamos con una oficina previa, esta se enfocaba casi exclusivamente en movilidades nacionales y muy pocas internacionales. Reconocemos que este es un proyecto inacabado que requiere no solo de la experiencia de quienes siempre han estado al frente —como la maestra Dorian Ruiz Palma—, sino también de un compromiso institucional real para asumir este espacio como un eje de crecimiento universitario.</p><p>Actualmente, trabajamos en los últimos detalles del micrositio de la red dentro de nuestra página institucional y estamos por concluir la gestión de los cursos impartidos por Coursera para toda nuestra comunidad universitaria. Esta plataforma representa una estrategia de «internacionalización en casa», dado que los cursos son en línea y permiten a administrativos, estudiantes y académicos reducir algunas barreras económicas y geográficas mediante la adquisición de competencias de alcance global. No obstante, el fortalecimiento de la oficina de internacionalización debe ir acompañado de políticas lingüísticas inclusivas para que el idioma y el uso del inglés no se conviertan en un filtro de exclusión socioeconómica.</p><p>Para quienes escribimos estas líneas, el reto más importante no reside en las capacidades académicas de nuestros profesores y estudiantes, ni en lograr que se visualicen en espacios internacionales; consideramos que eso es fácil de encauzar siempre que existan las condiciones institucionales mínimas para garantizar la consecución de los proyectos.</p><p>En este sentido, sostenemos que el principal desafío de nuestra universidad radica en la gestión de los recursos internacionales. Necesitamos que estos fondos fluyan con transparencia dentro de la administración financiera, superando las rigideces institucionales y técnicas propias del presupuesto público nacional; por ello, resulta urgente fortalecer nuestras capacidades en este campo. La solución a los problemas en la gestión financiera de recursos internacionales es un aspecto que debe trabajarse si realmente queremos que la internacionalización en nuestro contexto deje de ser un privilegio y se convierta en un instrumento de justicia social para nuestros estudiantes.</p><h3>Consideraciones finales</h3><p>La experiencia de la UNICACH en RIUDICC permite reconocer que la internacionalización no comienza ni termina con el desplazamiento de personas. También exige estructuras administrativas capaces de gestionar recursos, mecanismos de acompañamiento académico y lingüístico, y criterios de participación que consideren las desigualdades de origen. En este proceso, la colaboración internacional debe construirse desde la reciprocidad: las universidades chiapanecas tienen tanto que aprender como que aportar, especialmente en materia de diversidad biocultural, sostenibilidad y saberes comunitarios.</p><p>De cara al futuro, proponemos consolidar una estrategia institucional con metas verificables: ampliar la participación de estudiantes de contextos rurales e indígenas; fortalecer la formación en lenguas y competencias interculturales; documentar los resultados de la movilidad y de la internacionalización en casa; y establecer procedimientos claros y transparentes para la administración de fondos. El desafío central es convertir una experiencia prometedora en una política universitaria sostenible, incluyente y socialmente pertinente.</p><h3>Referencias</h3><p>Chiapas Paralelo. (2025, agosto). Más allá de los números: Chiapas encabeza la pobreza multidimensional en México. <a href=\"https://www.chiapasparalelo.com/opinion/invitados/2025/08/mas-alla-de-los-numeros-chiapas-encabeza-la-pobreza-multidimensional-en-mexico/\">https://www.chiapasparalelo.com/opinion/invitados/2025/08/mas-alla-de-los-numeros-chiapas-encabeza-la-pobreza-multidimensional-en-mexico/</a></p><p>Gobierno del Estado de Chiapas. (s.f.). Ubicación geográfica y biodiversidad de Chiapas. <a href=\"https://chiapas.gob.mx/ubicacion/\">https://chiapas.gob.mx/ubicacion/</a></p><p>Programa Delfín. (s.f.). Objetivos del Programa Interinstitucional para el Fortalecimiento de la Investigación y el Posgrado del Pacífico. <a href=\"https://programadelfin.org.mx/sitio/programa-objetivos.php\">https://programadelfin.org.mx/sitio/programa-objetivos.php</a></p><p>Robertson, R. (1995). Glocalization: Time-space and homogeneity-heterogeneity. En M. Featherstone, S. Lash, &amp; R. Robertson (Eds.), <i>Global modernities</i> (pp. 25–44). SAGE Publications.</p>",
   "pdf": "docs/publicaciones/rojas-orantes-2026-internacionalizacion-unicach.pdf",
   "permiso": true
  },
  {
   "slug": "minguez-2025-oficinas-de-internacionalizacion",
   "tipo": "Conferencia",
   "anio": 2025,
   "fecha": "2025-08-27",
   "titulo": "Guía para la creación, gestión y fortalecimiento de las oficinas de internacionalización universitaria en América Latina y el Caribe",
   "autores": [
    "Emilio Mínguez Torres"
   ],
   "autores_cita": [
    "Mínguez Torres, E."
   ],
   "institucion": "Universidad del Caribe (UNICARIBE)",
   "revista_evento": "II Encuentro Internacional RIUDICC, Ciudad de Guatemala, 27 de agosto de 2025",
   "idioma": "es",
   "temas": [
    "Gestión de la internacionalización",
    "Movilidad académica",
    "Alianzas y redes universitarias"
   ],
   "resumen": "Esta conferencia, presentada en el segundo encuentro internacional de RIUDICC, propone un orden para crear una oficina de internacionalización universitaria y, cuando ya existe, mejorarla. Emilio Mínguez Torres, entonces rector de la Universidad del Caribe (UNICARIBE), sostiene que la decisión de ser una universidad internacional debe reflejarse en la misión, la visión y el plan estratégico, y que cada institución debe conocerse antes de elegir destinos y socios. Plantea que la oficina forme parte de la política del equipo rectoral y se relacione de forma transversal con las áreas académica, de investigación y de vinculación, que la dirija una persona con experiencia académica internacional y que crezca por etapas, con presupuesto e indicadores desde el inicio. Repasa además las alianzas, el reconocimiento de créditos, los criterios de selección de estudiantes, la movilidad con fines sociales, la investigación, la internacionalización en casa, la formación continua y la participación en redes.",
   "palabras_clave": [
    "oficinas de internacionalización",
    "relaciones internacionales universitarias",
    "movilidad académica",
    "indicadores",
    "alianzas universitarias",
    "internacionalización en casa",
    "formación continua",
    "responsabilidad social universitaria"
   ],
   "texto": "<h3>Decisiones institucionales previas</h3><p>Voy a proponer un orden para llegar a tener una oficina de internacionalización y, cuando ya se tiene, mejorarla. Casi todos los aquí presentes tienen experiencia en movilidad y oficinas que funcionan mejor o peor, de modo que no espero aportar mucho. Sí quiero dejar una idea de fondo. La movilidad internacional ha cambiado desde que empezó, porque cambian las situaciones geopolíticas y financieras, la forma en que se conceden las ayudas y las propias generaciones de estudiantes, que tienen otras preocupaciones y requieren otra manera de captarlos para la movilidad.</p><p>Una universidad se parece a un pequeño país: tiene personas, financiación, problemas de contexto y, en ocasiones, tensiones geopolíticas con su entorno. En todos los casos debe conservar su autonomía, y esa autonomía se ejerce al decidir qué quiere ser. Si queremos que la universidad sea internacional, eso debe quedar plasmado, en primer lugar, en su visión y su misión. No necesitan mencionar expresamente la internacionalización, pero sí recoger valores que muestren que la universidad no está aislada y que se proyecta hacia afuera. El plan estratégico fija después las líneas que debe cubrir la internacionalización y la relación con otras entidades, locales e internacionales.</p><p>Desde el punto de vista académico, hay que orientar la internacionalización hacia determinadas áreas estratégicas y decidir qué niveles abarca, si todos o solo una parte. También hay que definir el alcance geográfico. Se puede empezar por una zona cercana, como en el proyecto que se presentó ayer, situado en una región limítrofe, donde la movilidad es de proximidad y cuesta menos que una movilidad a mayor distancia. A partir de ahí hay que pensar en la estructura y los recursos que la sostendrán.</p><p>La agenda debe centrarse en la parte académica y, cada vez más, en la investigación. Quiero insistir, como dijeron otros conferencistas, en que debe incluir a los estudiantes además de a los profesores, para que el conocimiento se transmita y se asiente en la institución. La dimensión social, por su parte, pesa cada vez más en la movilidad.</p><h3>Diagnóstico institucional y destinos</h3><p>Lo primero es saber cómo es nuestra universidad: cómo es su profesorado, qué oferta académica tiene y si los estudiantes cuentan con posibilidades de movilidad. También importa dónde está. No es lo mismo una capital que un pueblo aislado, donde los problemas aumentan.</p><p>Hay que definir después a dónde vamos: qué visión internacional tenemos y cómo identificamos los destinos. No todos tienen que ser de gran calidad, pero sí deben guardar alguna relación con la nuestra. Existen modelos que permiten saber si hay afinidad entre dos instituciones. Ocurre algo parecido cuando un investigador quiere colaborar con otro. Influye la personalidad de cada uno, y la transmisión del conocimiento no siempre es fácil.</p><p>También hay que preguntarse cómo queremos que se considere a la universidad en el ámbito internacional, si aspiramos a figurar en los rankings o nos basta con tener visibilidad. Y, sobre todo, qué impacto tendrá la internacionalización en nuestra comunidad universitaria. Si eso no está claro, lo mejor es quedarse en casa, donde ya tenemos estudiantes y relaciones con las instituciones y con el medio, que no es poco.</p><p>Los objetivos son el intercambio, la investigación, la dimensión social, la difusión de la cultura y la sostenibilidad, entendida en sentido económico, ambiental y de relación entre los pueblos.</p><h3>Plan y líneas de trabajo</h3><p>Todo esto requiere un plan. Hay que tener una visión, es decir, saber por qué y para qué; una estructura, de la que hablaré enseguida; un equipo y una serie de acciones. En muchas universidades la mayor parte de la movilidad se ha hecho de persona a persona, por relaciones personales y no institucionales. Después hay que ir paso a paso, y la oficina crece poco a poco.</p><p>El trabajo se organiza en tres líneas. En la educativa se comparte la visión y la experiencia de cada institución en educación internacional, incluido el currículo. En la investigación conviene una visión complementaria. Ninguna universidad investiga en todo, cada una tiene sus puntos fuertes, y la carencia de unas y la fortaleza de otras pueden dar lugar a un programa que se financie en conjunto. La tercera es la movilidad con fines sociales, es decir, la cooperación académica en proyectos sociales internacionales.</p><p>Me detengo en esta tercera línea. Les aseguro que, cuando se presenta así a los estudiantes, aumenta su disposición a moverse, sobre todo si van a hacer cooperación de responsabilidad social. Las empresas hablan de responsabilidad social corporativa. Yo prefiero hablar de responsabilidad social universitaria, porque las universidades también la tienen. Esta línea apunta al desarrollo humano y al compromiso social, como se vio en el panel sobre los Objetivos de Desarrollo Sostenible.</p><p>En Europa la movilidad se centró sobre todo en el intercambio de estudiantes y de investigadores y ahora se orienta a cuestiones de alta tecnología. En la región iberoamericana y latinoamericana hay muchas acciones ligadas a la responsabilidad social. Incluso se puede pensar en un apoyo a los gobiernos. No sé si es demasiado utópico, pero es posible que las universidades transmitan a otras las malas experiencias de un país para que se reflexione y se haga mejor. Están además la transferencia de tecnología y los proyectos sociales globales.</p><h3>Funciones y ubicación de la oficina</h3><p>Las funciones de una oficina de internacionalización las conocemos todos, igual que sus problemas, que son cómo enviar a los nuestros y cómo recibir a quienes llegan de fuera. Recibirlos se parece a recibir visitantes en un gobierno. Hay que saber cómo tratarlos y ubicarlos, definir de antemano en qué actividades participarán y ofrecerles un plan de formación durante toda su estancia.</p><p>En cuanto a la estructura, puede haber un vicerrectorado de relaciones internacionales o una dirección general, como está pensando el director de San Carlos. Lo que sí debe existir es una relación transversal con el resto de la universidad. Cuando yo era vicerrector académico de una universidad, había un vicerrector de relaciones internacionales que establecía sus contactos, pero a la hora de aplicarlos surgían muchos problemas para valorar lo que se hacía fuera y para integrar a quienes llegaban en grupos que aumentaban el número de estudiantes por aula.</p><p>Por eso la oficina debe estar dentro de la política del equipo rectoral y conectada con el vicerrectorado académico, la investigación, la vinculación y la estrategia. Su organización interna puede variar, pero necesita una parte administrativa, una parte operativa y una dirección académica. Dentro de ella están la movilidad académica, que atiende a estudiantes y profesores, el currículo internacional, los idiomas y las competencias, y las alianzas y los convenios. La relación transversal con los órganos de gobierno es lo más importante, porque la oficina no puede ser una unidad independiente. Es, por decirlo así, el ministro de Asuntos Exteriores de la universidad, pero siempre dependiente del presidente.</p><h3>Perfil de la dirección</h3><p>Quien dirija la oficina debería ser, a mi juicio, un académico, aunque también puede ser un gestor. En cualquier caso, necesita experiencia internacional y académica y conocer cómo funcionan los procesos y los programas de su propia universidad. Si va a moverse en otros ámbitos idiomáticos, necesita al menos conocimiento de inglés. En lo personal, debe ser comunicativo, empático y confiable con otras culturas. Tiene que conocer los aspectos culturales de los lugares donde trabaja, que no son los mismos en Asia, en Latinoamérica o en Europa, ni en China o Japón. Y debe tener lealtad con la institución.</p><h3>Etapas de crecimiento</h3><p>Si se está empezando, conviene avanzar poco a poco, con un proyecto inicial de movilidad básico, un presupuesto, que es imprescindible, y objetivos con indicadores de calidad que permitan ver los resultados. Como decía uno de los participantes del panel, podemos gastar bien el presupuesto, pero tenemos que ver los resultados.</p><p>Al avanzar hace falta una estrategia de crecimiento: más programas compartidos, una oferta internacional de periodos cortos, como semestres, estancias para hacer el trabajo final de maestría, presentar una tesis o colaborar en una tesis doctoral, y una mayor diversidad de prácticas internacionales. Las prácticas son un tema que se discute mucho en foros y reuniones en línea. Conseguirlas obliga a entrar en el mundo empresarial, y eso no es sencillo, pero se va avanzando. A más largo plazo pueden ofrecerse carreras bilingües, programas de formación continua internacional, cada vez más frecuentes, y programas de creación de delegaciones.</p><p>Como somos pequeños países, tenemos que crear embajadores para colaborar, no para competir, es decir, delegaciones propias en universidades socias, y viceversa, que faciliten el intercambio. La experiencia que tuvimos fue bastante buena. Una la teníamos compartida con la Complutense y la otra en China. Esas delegaciones permitían promover estancias de investigación de estudiantes en universidades socias, prácticas en industrias, con lo que se conoce el sector productivo y la zona, contactos con instituciones del Estado y reuniones científicas, y dar seguimiento a programas internacionales, como los proyectos de la Unión Europea en los que estamos ahora, que enseñan a presentar proyectos en colaboración.</p><h3>Alianzas, convenios y selección de estudiantes</h3><p>Conviene identificar universidades afines y del mismo nivel. En cada alianza hay que tener claro qué vamos a compartir. Lo recomendable es empezar con aquellas con las que el diálogo es más cercano.</p><p>Importan también los acuerdos específicos de exención de tasas. Cuando fui vicerrector en la Universidad Politécnica de Madrid, unos 80 estudiantes al año se movían a una universidad de Chicago. Se acordó con ella que pagaran las tasas que corresponden a los estudiantes del propio estado, no las de quienes proceden del resto de Estados Unidos, que son completamente distintas.</p><p>Para quienes se mueven se necesita un acuerdo de reconocimiento de créditos, el <em>learning agreement</em>, donde quede muy claro qué van a hacer los estudiantes. Cuando regresan, el registro de calificaciones (<em>transcript of records</em>) permite validar los créditos. Lo demás es más o menos estándar y todos lo conocen, como la difusión de las convocatorias, también en redes sociales.</p><p>Como las plazas de movilidad son limitadas, la selección debe seguir estándares de calidad e indicadores: la duración de la estancia, el expediente académico, el nivel de idioma y, en algunos casos, la capacidad de autofinanciación. En la Politécnica valorábamos que los candidatos no tuvieran asignaturas suspensas del curso anterior. El nivel de idioma es imprescindible, y en algunos destinos se exige uno determinado. La autofinanciación se discutió mucho en Europa, porque las becas no cubrían todos los gastos del estudiante y los programas los pagaban en buena parte las familias. Algunas universidades y comunidades, al menos en España, decidieron establecer ayudas. La menciono en último lugar porque no siempre es exigible, y menos con poblaciones que tienen dificultades de movilidad, como en el caso de nuestro proyecto.</p><p>Para estimular a nuestros estudiantes hay que explicarles lo que ganan: un socio de buen nivel, costos bajos, becas, equivalencia de créditos, en algunos casos prácticas curriculares y experiencias culturales. Para atraer a estudiantes internacionales sirven los cursos de verano cortos, de una semana o pocos días, que permiten conocer la universidad, y una Semana Internacional con actividades extracurriculares, que también atrae mucho.</p><p>Otras acciones ayudan a crecer: participar en redes y asociaciones internacionales, obtener acreditaciones internacionales, que son un buen reclamo para estudiantes de otros lugares, y contar con personal que hable idiomas.</p><h3>Investigación, internacionalización en casa y formación continua</h3><p>En investigación, la internacionalización permite contar con investigadores que impartan temas que la universidad no cubre en ese momento. Para eso sirven los profesores invitados, los programas de corta duración para los profesores propios, las estancias sabáticas y los recursos competitivos internacionales. En Europa se empezó a hablar de compartir grandes instalaciones en lugar de financiar otras nuevas, y compartir exige complementariedad. Por eso importa saber, antes de hacer un acuerdo, si las dos universidades son complementarias en algo, porque eso lleva a proyectos conjuntos, mejor aún si hay otros socios. Desde ahí se puede involucrar a estudiantes que luego pueden hacer un doctorado. Los doctorados internacionales son muy importantes porque permiten establecer muchas relaciones y abordar temas técnicos y también sociales. Formar parte de comités científicos posiciona a la universidad y enseña cómo se publica.</p><p>La internacionalización en casa es algo que empezamos a aprender a raíz de la pandemia. Requiere plataformas tecnológicas potentes. Los cursos COIL y los cursos síncronos y asíncronos llegan a un gran número de estudiantes y les dan experiencia internacional. Si no hay financiación para la movilidad física, permiten hacerla de forma virtual y favorecen a los estudiantes con limitaciones para viajar. Se aplica sobre todo en formación continua y en maestrías, pero debemos buscar la manera de mantener también un acercamiento personal, que es importante.</p><p>La formación continua permite la colaboración internacional y la innovación en los procesos, la interacción con públicos de culturas diversas y una reputación institucional internacional, y actualiza las prácticas educativas y tecnológicas. Es también una fuente de ingresos, porque con cursos virtuales se llega a más profesionales, que demandan cada vez más cursos de actualización por la rapidez con que evolucionan el conocimiento y la tecnología.</p><p>Si lo han notado, hasta ahora no he hablado de inteligencia artificial. Está implícita en todo lo que hemos dicho.</p><h3>Redes, indicadores y presupuesto</h3><p>Estamos en una red, y las redes son foros de encuentro, debate, colaboración y aprendizaje que complementan el trabajo de las oficinas. Exigen compromisos asumidos. En nuestro caso, hay uno que debemos firmar todos los rectores, según figura en uno de los grupos de trabajo. Permiten participar en muchos niveles, hacer propuestas nuevas y sumarse a proyectos, e incluyen informes periódicos y evaluación.</p><p>Los indicadores son necesarios. Entre los más importantes están cuántos estudiantes extranjeros llegan, cuántos de los nuestros salen, cuántos profesores van y cuántos vienen. Cada oficina puede definir otros muchos.</p><p>Para tener éxito hace falta presupuesto, que depende de fondos propios y de fondos externos. El panel ya dijo buena parte de lo que yo no voy a repetir. Los programas sabáticos, las visitas de profesores extranjeros y la presencia internacional en conferencias requieren al menos fondos propios.</p><h3>Conclusiones</h3><p>Una universidad nunca puede dejar de ser internacional; tenemos que incorporar esa dimensión. Cuando me presenté como candidato a director o decano, llevaba tres ejes: mejorar la calidad académica, la investigación y la internacionalización. La escuela que dirigí enviaba cada año a 300 estudiantes de un total de 4.000. Ese era el objetivo. Sirve para compartir conocimiento, para aprender, porque siempre se aprende, para darlo a los demás y para formar en valores humanos, sociales y ambientales. Lo dijo ayer con claridad el rector de la Universidad de Chiapas. Son temas cada vez más presentes, para hacer las relaciones más humanas y el planeta más sostenible en todos los aspectos.</p>",
   "nota": "Nota editorial: texto editado a partir de la transcripción de la conferencia y reorganizado por temas para su lectura. Se conservan las ideas y expresiones del ponente; se han eliminado repeticiones, frases incompletas, pasajes ininteligibles y las referencias a las diapositivas, así como los saludos y las menciones personales.",
   "pdf": "docs/publicaciones/minguez-2025-oficinas-de-internacionalizacion.pdf",
   "permiso": false,
   "permiso_nota": "Publicada por decisión de la coordinación (Suany Rosario), 2026-12-19. Falta la autorización del ponente: al recibirla, cambiar \"permiso\" a true. Fecha (27 de agosto de 2025) confirmada por la coordinación con la hora de la grabación y el programa del encuentro."
  }
 ],
 "blog": [
  {
   "slug": "de-los-convenios-a-la-colaboracion-academica",
   "titulo": {
    "es": "De los convenios a la colaboración académica internacional"
   },
   "autor": "Suany Rosario",
   "cargo": "Universidad Autónoma de Santo Domingo (UASD)",
   "institucion": "universidad_autonoma_santo_domingo",
   "evento": "",
   "fecha": "2026-12-20",
   "extracto": {
    "es": "Una universidad puede tener numerosos convenios internacionales y encontrar dificultades para convertirlos en actividades que beneficien a su comunidad."
   },
   "texto": {
    "es": "<p>Una universidad puede tener numerosos convenios internacionales y encontrar dificultades para convertirlos en actividades que beneficien a su comunidad. ¿Qué hace falta para que esos acuerdos se traduzcan en oportunidades de formación, investigación y movilidad?</p><p>Durante el tiempo que trabajamos en RIUDICC, hemos aprendido y compartido experiencias sobre la gestión de recursos y los desafíos que enfrentamos al trabajar la cooperación con otras instituciones internacionales.</p><h3>Los convenios y su puesta en marcha</h3><p>Hemos hablado de las dificultades que aparecen cuando un convenio marco se firma antes de definir las actividades que desarrollarán las instituciones.</p><p>Una de las experiencias compartidas mostró cómo una colaboración previa en investigación había servido de base para formalizar un acuerdo. El trabajo entre los equipos permitió identificar intereses comunes y dar contenido académico al convenio.</p><p>Esta experiencia invita a revisar cómo se gestionan los acuerdos internacionales. ¿Quién dará seguimiento a las actividades? ¿Qué recursos se necesitan? ¿Cómo sabremos si el convenio está beneficiando a estudiantes, docentes e investigadores?</p><p>Responder estas preguntas desde el inicio puede facilitar el trabajo de las oficinas responsables.</p><h3>Otras formas de participar</h3><p>La disponibilidad de recursos para financiar viajes fue otra de las preocupaciones que compartimos. Las clases espejo y las experiencias de colaboración virtual aparecieron entre las posibilidades para ampliar la participación de estudiantes y docentes.</p><p>Estas modalidades permiten que profesores de distintas universidades compartan actividades de enseñanza y que sus estudiantes intercambien experiencias desde sus propias aulas. Su organización requiere coordinación académica, objetivos de aprendizaje compartidos y una planificación que tenga en cuenta las condiciones de cada grupo.</p><h3>Cómo conocer los resultados</h3><p>Destacamos la importancia de contar con indicadores para valorar el trabajo de las oficinas de relaciones internacionales.</p><p>Además de registrar los convenios firmados y las movilidades realizadas, conviene conocer cuántos acuerdos dieron lugar a actividades académicas, qué proyectos de investigación se desarrollaron y quiénes pudieron participar.</p><p>La experiencia deja una pregunta útil para nuestras universidades. De los convenios que hemos firmado, ¿cuántos mantienen hoy una colaboración activa y qué oportunidades han generado para nuestra comunidad?</p>"
   },
   "permiso": true
  },
  {
   "slug": "quien-es-la-mas-vulnerable",
   "titulo": {
    "es": "¿Quién es la más vulnerable?"
   },
   "autor": "Suany Rosario",
   "cargo": "Universidad Autónoma de Santo Domingo (UASD)",
   "institucion": "universidad_autonoma_santo_domingo",
   "evento": "",
   "fecha": "2026-11-08",
   "extracto": {
    "es": "En 2025 recibimos una solicitud de beca KA171 para una movilidad a Francia, donde serían beneficiadas 3 personas. Comenzamos con el proceso de difusión de la beca en las comunidades de estudiantes…"
   },
   "texto": {
    "es": "<p>En 2025 recibimos una solicitud de beca KA171 para una movilidad a Francia, donde serían beneficiadas 3 personas. Comenzamos con el proceso de difusión de la beca en las comunidades de estudiantes. Debían ser estudiantes de ingenierías o ciencias aplicadas, ya que esa era la naturaleza de la institución anfitriona, el Instituto Nacional de Ciencias Aplicadas (INSA), en Rouen, Francia.</p><p>Solo aplicaron unas cuantas personas. Algunas fueron descartadas porque sus carreras no eran compatibles. Luego estaban los filtros del idioma, tener un buen récord académico y poseer algún mérito por labores comunitarias. Resultaron ser 3 chicas. Teníamos a nuestras 3 seleccionadas.</p><p>Creamos un grupo para compartir instrucciones y mantenerlas informadas del proceso. Una de ellas era la más despierta, siempre estaba activa y todo lo que le instruía lo captaba de inmediato. Era la que mostraba más interés, inspiraba a las demás, buscaba información, pedía más orientación.</p><p>Recuerdo que para esos días montamos una actividad sobre oportunidades de movilidad de Campus France y ella fue. Pude conocerla en persona. Aprovechó la charla para aprender más sobre el proceso. Como gestora, te sientes bien cuando encuentras jóvenes con ese marcado interés de aprovechar una oportunidad.</p><p>Cuando pensábamos que todo iba bien, surgió una situación. La universidad anfitriona nos informó que no había suficientes asignaturas en inglés para las estudiantes de esa carrera y que, sin un dominio suficiente del francés, no podrían ser recibidas. Por suerte, la universidad también tenía interés en recibir a nuestras estudiantes y se consiguió aplazar la movilidad. Finalmente, fueron aceptadas para el siguiente semestre.</p><p>Cuando se acercaba la fecha de firmar los documentos para su movilidad, me escribe la encargada de movilidad de la universidad anfitriona y me informa que, como parte de la beca, había una ayuda especial de 1,200 euros para \"people with fewer opportunities\".</p><p>Pero yo tengo tres estudiantes. Me sentí como el sabio rey Salomón ante esta disyuntiva.</p><p>Traté de ver si podía conseguir la ayuda para las tres y me dijeron que solo se ofrecía a dos. De verdad que es difícil decidir cuando estás en una universidad pública, donde gran parte de la matrícula corresponde a estudiantes de bajos recursos. ¿Cómo demostrar cuál era la más vulnerable de las tres? Y lamentablemente, la que tenía más interés parecía tener mejores condiciones de vida. El convenio especificaba lo siguiente:</p><blockquote class=\"cita\" lang=\"en\"><p>“Participants will be required to provide supporting documents, such as proof of eligibility for university grants or social assistance, as well as evidence demonstrating their inability to participate in mobility without additional financial support.”</p></blockquote><p>Ahora bien, ¿cómo podía demostrar que mis chicas eran vulnerables, cuando gran parte de la población estudiantil de la UASD procede de familias de escasos recursos? Pues, lo primero es que nuestra universidad tiene diferentes categorías según la procedencia de los estudiantes. Quienes estudiaron en liceos públicos pertenecen a la categoría 50, una de las más bajas, mientras que los egresados de colegios privados pagan según la mensualidad de la institución de donde proceden.</p><p>Revisando sus antecedentes, dos de las jóvenes pertenecían a la categoría 50. Sin embargo, la más despierta procedía de una institución católica ubicada en una zona un poco más privilegiada y pertenecía a la categoría 60. Luego, revisando sus direcciones de residencia en los documentos de identidad, pude identificar que las otras dos vivían en zonas consideradas de alta vulnerabilidad.</p><p>Así que preparé una carta para justificar su condición de vulnerabilidad. Expliqué que nuestra universidad, por su naturaleza pública, facilita el acceso a la educación superior a estudiantes de escasos recursos, mediante un sistema de categorías de pago según su procedencia. Dos de las jóvenes pertenecían a la categoría 50, reservada para estudiantes de liceos públicos, mientras que la tercera estaba en la categoría 60, correspondiente a quienes proceden de colegios privados.</p><p>La carta fue firmada por el vicerrector y enviada al INSA, incluyendo también el expediente de la tercera estudiante y explicando que, aunque pertenecía a la categoría 60, el costo de su matrícula no llegaba siquiera a los 100 euros por semestre.</p><p>Así que, al informarles a las chicas que solo dos de ellas podrían ser beneficiadas con esa ayuda de 1,200 euros adicionales, les dije:</p><blockquote class=\"dicho\"><p>Sé que las tres estudiaron en instituciones del estado, pero dos de ustedes caen en la categoría de \"person with fewer opportunities\".</p></blockquote><blockquote class=\"dicho\"><p>Como ustedes son un grupo de tres, serán como 3 hermanas que se brindarán apoyo durante esta experiencia lejos de casa, si conseguimos esa ayuda, la que no sea beneficiada ustedes la ayudan.</p></blockquote><p>La justificación fue aceptada y las dos jóvenes recibieron la ayuda adicional. Pero seguía pensando en la tercera. Que pagara una categoría diferente o viviera en una zona menos vulnerable no significaba necesariamente que tuviera los recursos suficientes para realizar aquella movilidad. Una vez más, les recordé:</p><blockquote class=\"dicho\"><p>Ustedes recibieron una ayuda adicional de 1200 euros. A ustedes les toca apoyar a su compañera que también tiene las mismas necesidades que ustedes. Y para que el dinero les rinda es bueno que se manejen como un grupo. Vayan investigando desde ahora dónde se hospedarán [...], luego les puedo dar más tips de supervivencia que conozco.</p></blockquote><p>Por lo que sé, así lo hicieron.</p><p>Las jóvenes llegaron a Francia en enero de 2026, después de superar los obstáculos del idioma y algunos trámites propios del proceso.</p><p>Al final, la ayuda económica fue para dos, pero la experiencia, las alegrías y la oportunidad de salir juntas fueron para las tres. Se apoyaron mutuamente y crearon un vínculo como hermanas que salieron de su zona de confort, quizás con miedo, pero unidas para vivir una experiencia que seguramente recordarán por toda la vida.</p>"
   },
   "permiso": true
  }
 ],
 "publicaciones_destacadas": [],
 "testimonios": [
  {
   "nombre": "Ruth Mariel Deschamps",
   "institucion": "universidad_autonoma_santo_domingo",
   "carrera": "Ingeniería Química",
   "movilidad": "Erasmus+ · Un semestre en INSA Rouen Normandie (Francia), de enero a mayo de 2026",
   "texto": "Vivir durante seis meses en Francia, realizando un intercambio académico en INSA Rouen, ha sido una de las experiencias más increíbles y enriquecedoras de mi vida.",
   "parrafos": [
    "Vivir durante seis meses en Francia, realizando un intercambio académico en INSA Rouen, ha sido una de las experiencias más increíbles y enriquecedoras de mi vida. No solo significó estudiar en una institución diferente, sino también salir de mi país por primera vez, enfrentarme a un entorno completamente nuevo y aprender a desenvolverme en una cultura distinta a la mía.",
    "Desde el primer momento, todo representó un aprendizaje. Adaptarme al clima, que era muy diferente al que estaba acostumbrada, conocer personas de distintas nacionalidades, descubrir nuevas costumbres y experimentar una forma de vida diferente hizo que cada día fuera una oportunidad para aprender algo nuevo.",
    "Tuve la oportunidad de conocer distintas ciudades, disfrutar de su arquitectura, su historia, su gastronomía y de todo lo que hace especial a la cultura francesa. Cada lugar que visité me dejó recuerdos únicos y me permitió apreciar la riqueza cultural que existe más allá de nuestras fronteras. También fue muy interesante conocer el sistema educativo, la dinámica de las clases y la manera en que se desarrolla la vida estudiantil en otro país.",
    "Sin duda, una de las cosas más bonitas fue compartir con personas de diferentes culturas, intercambiar ideas, conocer otras perspectivas y darme cuenta de que, aunque podamos tener costumbres y formas de pensar distintas, siempre hay algo nuevo que podemos aprender de los demás.",
    "Esta experiencia me abrió muchísimo la mente. Me hizo comprender que el mundo es enorme, que existen muchísimas culturas, lugares, personas y oportunidades por descubrir, y que salir de nuestra zona de confort puede llevarnos a vivir cosas que jamás imaginamos.",
    "Hoy puedo decir que regresé con muchos más conocimientos que los académicos: me llevo aprendizajes personales, recuerdos inolvidables, nuevas amistades y una perspectiva diferente de la vida.",
    "Si tuviera que volver a tomar la decisión, lo haría una y mil veces más. No me arrepiento de nada. Esos meses fueron una experiencia que siempre llevaré conmigo y que, sin duda, despertó en mí aún más deseos de seguir explorando, aprendiendo y descubriendo todo lo que el mundo tiene para ofrecer."
   ],
   "consejo": "Que se atrevan a vivir la experiencia, incluso si sienten miedo o incertidumbre. No esperen a sentirse completamente preparados para dar el paso. Salir de su zona de confort puede llevarlos a descubrir lugares, personas y, sobre todo, nuevas versiones de ustedes mismos. No dejen pasar una oportunidad que podría cambiarles la vida.",
   "foto": "img/testimonios/ruth-mariel-deschamps.jpg",
   "idioma": "es",
   "fecha": "2026-11-07",
   "permiso": true,
   "foto_vertical": true,
   "foto_alt": "Ruth Mariel Deschamps frente a la torre Eiffel, en París",
   "permiso_nota": "Autorización por escrito de la estudiante, 2026-11-07"
  },
  {
   "nombre": "Paola Rodríguez Brea",
   "institucion": "universidad_autonoma_santo_domingo",
   "carrera": "Ingeniería Química",
   "movilidad": "Erasmus+ · Un semestre en INSA Rouen Normandie (Francia), de enero a mayo de 2026",
   "texto": "Mi experiencia de movilidad fue profundamente transformadora, tanto a nivel personal como académico.",
   "parrafos": [
    "Mi experiencia de movilidad fue profundamente transformadora, tanto a nivel personal como académico. A través del programa Erasmus+, tuve la oportunidad de cursar un semestre completo en INSA Rouen Normandie, en Francia. Durante ese tiempo pude adaptarme a una dinámica académica internacional de alto nivel, conectar con personas de diversas culturas y nacionalidades, y explorar la riqueza cultural y cotidiana de Europa."
   ],
   "consejo": "A quienes estén considerando postularse o sientan temor, les aconsejo informarse a fondo sobre el destino antes de viajar y, si viajan en grupo, construir una red de apoyo sólida desde el inicio. Al llegar, busquen integrarse activamente en la comunidad estudiantil y local; salir de la zona de confort da miedo al principio, pero no dejen que la incertidumbre les impida vivir una experiencia que amplía por completo la visión del mundo y del futuro profesional.",
   "foto": "img/testimonios/paola-rodriguez-brea.jpg",
   "idioma": "es",
   "fecha": "2026-11-08",
   "permiso": true,
   "foto_vertical": true,
   "foto_posicion": "50% 90%",
   "foto_alt": "Paola Rodríguez Brea en una calle de París, con la torre Eiffel al fondo",
   "permiso_nota": "Autorización de la estudiante confirmada por la coordinación, 2026-11-08"
  },
  {
   "nombre": "Warlenys Paula Sarante",
   "institucion": "universidad_autonoma_santo_domingo",
   "carrera": "Ingeniería Química",
   "movilidad": "Erasmus+ · Un semestre en INSA Rouen Normandie (Francia), de enero a mayo de 2026",
   "texto": "Participar en un programa de movilidad internacional en Francia fue una de las experiencias más transformadoras de mi vida académica y personal.",
   "parrafos": [
    "Participar en un programa de movilidad internacional en Francia fue una de las experiencias más transformadoras de mi vida académica y personal. Como estudiante de Ingeniería Química de la UASD, tener la oportunidad de cursar un semestre en el INSA Rouen Normandie significó salir por completo de mi zona de confort, adaptarme a otro idioma y enfrentarme a un sistema educativo muy exigente, con laboratorios, proyectos de investigación y cursos avanzados en áreas como materiales y espectroscopía.",
    "Al principio es normal sentir miedo, dudas o pensar que estas oportunidades son inalcanzables, especialmente cuando uno viene de un entorno donde no siempre se habla de movilidad internacional. Sin embargo, vivirlo demuestra que sí es posible: las becas y programas como Erasmus+ existen precisamente para abrirnos esas puertas.",
    "Más allá de lo académico, lo que más disfruté fue descubrir mi propia capacidad de adaptación, compartir con personas de distintas culturas."
   ],
   "consejo": "Que no se autoexcluyan por miedo o desconocimiento: infórmense, preparen sus documentos con tiempo, fortalezcan los idiomas y atrévanse a aplicar. Dar ese paso cambia por completo la visión que uno tiene de su carrera y de su propio potencial.",
   "foto": "img/testimonios/warlenys-paula-sarante.jpg",
   "idioma": "es",
   "fecha": "2026-12-15",
   "permiso": true,
   "foto_vertical": true,
   "foto_posicion": "50% 72%",
   "foto_alt": "Warlenys Paula Sarante con sus compañeras de intercambio Ruth Mariel Deschamps y Paola Rodríguez Brea en la nieve, frente a una casa de ladrillo en Francia",
   "permiso_nota": "Testimonio y foto enviados por la estudiante para su publicación; confirmado por la coordinación, 2026-12-15"
  }
 ],
 "redes": [
  {
   "red": "linkedin",
   "nombre": "LinkedIn",
   "url": "https://www.linkedin.com/company/riudicc"
  },
  {
   "red": "instagram",
   "nombre": "Instagram",
   "url": "https://www.instagram.com/riudicc"
  },
  {
   "red": "facebook",
   "nombre": "Facebook",
   "url": "https://www.facebook.com/profile.php?id=61573750623552"
  }
 ],
 "micro_observatorios": [
  {
   "institucion": "universidad_autonoma_santo_domingo",
   "url": "https://riudicc-uasd.pages.dev/#observatorio"
  },
  {
   "institucion": "universidad_ciencias_artes_chiapas",
   "url": "https://movilidad.unicach.mx/index.php?p=page&v=NDA="
  },
  {
   "institucion": "universidad_valle_guatemala",
   "url": "https://www.uvg.edu.gt/vida-estudiantil/relaciones-internacionales/"
  },
  {
   "institucion": "universidad_politecnica_chiapas",
   "url": "https://upchiapas.edu.mx/Internacionalizacion_Vinculacion"
  }
 ],
 "buzones": [
  {
   "institucion": "universidad_del_azuay",
   "nombre": "RIUDICC Universidad del Azuay",
   "correo": "erasmus@uazuay.edu.ec"
  },
  {
   "institucion": "universidad_san_carlos_guatemala",
   "nombre": "Cooperación USAC",
   "correo": "cooperacionusac@gmail.com"
  },
  {
   "institucion": "universidad_san_carlos_guatemala",
   "nombre": "Programas y Proyectos USAC",
   "correo": "programasusac@gmail.com"
  },
  {
   "institucion": "universidad_politecnica_chiapas",
   "nombre": "Incubadora Círculo de Innovación UPChiapas",
   "correo": "incubadora@upchiapas.edu.mx"
  }
 ],
 "observatorio_equipo": [
  {
   "rol": "director",
   "nombre": "Marcelo Calle Calle",
   "institucion": "universidad_del_azuay"
  },
  {
   "rol": "europa",
   "nombre": "Sebastiano Nucera",
   "institucion": "universita_studi_messina"
  },
  {
   "rol": "caribe",
   "nombre": "Bethy Linoska Díaz",
   "institucion": "universidad_caribe_unicaribe"
  },
  {
   "rol": "america_latina",
   "nombre": "Claudia Araceli Madariaga Aguilar",
   "institucion": "universidad_politecnica_chiapas"
  }
 ],
 "entregables": {
  "total": 24,
  "corte": "diciembre 2026"
 },
 "creditos": {
  "bloques": [
   {
    "rol": {
     "es": "Plataforma digital, comunicación y difusión (WP6)",
     "en": "Digital platform, communication and dissemination (WP6)",
     "it": "Piattaforma digitale, comunicazione e diffusione (WP6)",
     "fr": "Plateforme numérique, communication et diffusion (WP6)"
    },
    "personas": [
     {
      "nombre": "Universidad Politécnica Salesiana (UPS)",
      "inst": "Javier Francisco Toral Iñiguez"
     },
     {
      "nombre": "Universidad Politécnica de Chiapas (UPChiapas)",
      "inst": "Claudia Araceli Madariaga Aguilar"
     }
    ]
   },
   {
    "rol": {
     "es": "Colaboración",
     "en": "Collaboration",
     "it": "Collaborazione",
     "fr": "Collaboration"
    },
    "menor": true,
    "texto": {
     "es": "Apoyo en la organización y actualización de contenidos: Suany Elizabeth Rosario Díaz (Universidad Autónoma de Santo Domingo).",
     "en": "Support in organising and updating content: Suany Elizabeth Rosario Díaz (Universidad Autónoma de Santo Domingo).",
     "it": "Supporto nell'organizzazione e nell'aggiornamento dei contenuti: Suany Elizabeth Rosario Díaz (Universidad Autónoma de Santo Domingo).",
     "fr": "Appui à l'organisation et à la mise à jour des contenus : Suany Elizabeth Rosario Díaz (Universidad Autónoma de Santo Domingo)."
    }
   },
   {
    "rol": {
     "es": "Contenidos",
     "en": "Content",
     "it": "Contenuti",
     "fr": "Contenus"
    },
    "texto": {
     "es": "Universidades socias y asociadas de RIUDICC. Las noticias, fotografías y datos de la red proceden del sitio oficial, riudicc.org.",
     "en": "RIUDICC partner and associate universities. News, photos and network data come from the official site, riudicc.org.",
     "it": "Università partner e associate di RIUDICC. Notizie, fotografie e dati della rete provengono dal sito ufficiale, riudicc.org.",
     "fr": "Universités partenaires et associées de RIUDICC. Les actualités, photos et données du réseau proviennent du site officiel, riudicc.org."
    }
   },
   {
    "rol": {
     "es": "Datos del observatorio",
     "en": "Observatory data",
     "it": "Dati dell'osservatorio",
     "fr": "Données de l'observatoire"
    },
    "texto": {
     "es": "Micro-observatorio de movilidad de la UASD; Instituto de Estadística de la UNESCO (UIS), publicado por Our World in Data.",
     "en": "UASD mobility micro-observatory; UNESCO Institute for Statistics (UIS), published by Our World in Data.",
     "it": "Micro-osservatorio della mobilità della UASD; Istituto di Statistica dell'UNESCO (UIS), pubblicato da Our World in Data.",
     "fr": "Micro-observatoire de la mobilité de l'UASD ; Institut de statistique de l'UNESCO (ISU), publié par Our World in Data."
    }
   },
   {
    "rol": {
     "es": "Recursos y herramientas",
     "en": "Resources and tools",
     "it": "Risorse e strumenti",
     "fr": "Ressources et outils"
    },
    "texto": {
     "es": [
      "Mapa del mundo simplificado a partir de Apache ECharts (licencia Apache 2.0). Tipografías Bricolage Grotesque y Source Sans 3 (SIL Open Font License).",
      "En el desarrollo del sitio se utilizaron herramientas de inteligencia artificial como apoyo. Los contenidos son revisados y validados por el equipo responsable."
     ],
     "en": [
      "World map simplified from Apache ECharts (Apache 2.0 licence). Bricolage Grotesque and Source Sans 3 typefaces (SIL Open Font License).",
      "Artificial intelligence tools were used as support in developing the site. Content is reviewed and validated by the responsible team."
     ],
     "it": [
      "Mappa del mondo semplificata a partire da Apache ECharts (licenza Apache 2.0). Caratteri Bricolage Grotesque e Source Sans 3 (SIL Open Font License).",
      "Nello sviluppo del sito sono stati utilizzati strumenti di intelligenza artificiale come supporto. I contenuti sono rivisti e convalidati dal team responsabile."
     ],
     "fr": [
      "Carte du monde simplifiée à partir d'Apache ECharts (licence Apache 2.0). Polices Bricolage Grotesque et Source Sans 3 (SIL Open Font License).",
      "Des outils d'intelligence artificielle ont été utilisés en appui au développement du site. Les contenus sont relus et validés par l'équipe responsable."
     ]
    }
   }
  ],
  "fecha": "2026-11"
 },
 "menciones": [
  {
   "red": "linkedin",
   "autor": "Universidad del Azuay",
   "fecha": "2026-12-01",
   "titulo": "Jornada de intercambio con autoridades y docentes de Humanidades de la USAC en la Universidad del Azuay",
   "imagen": "img/menciones/linkedin-uda-visita-usac-humanidades.jpg",
   "url": "https://www.linkedin.com/posts/docentes-erasmus-udainternacional-ugcPost-7533638269327192064-fFs-/"
  },
  {
   "red": "linkedin",
   "autor": "RIUDICC",
   "fecha": "2026-11-16",
   "titulo": "Encuentro «Ciencia sin fronteras: Europa y América Latina conectadas por las Ciencias Sociales» en la UCM",
   "imagen": "img/menciones/linkedin-riudicc-ciencia-sin-fronteras.jpg",
   "url": "https://www.linkedin.com/feed/update/urn:li:share:7528136382117015554/"
  },
  {
   "red": "instagram",
   "autor": "UPChiapas",
   "fecha": "2026-11-11",
   "titulo": "Convocatoria de Becas 2026-2027 RIUDICC: cursos en línea para estudiantes de la UPChiapas",
   "imagen": "img/menciones/instagram-upchiapas-becas.jpg",
   "url": "https://www.instagram.com/p/Dfm5x6pTeRK/"
  },
  {
   "red": "instagram",
   "autor": "Relaciones Internacionales UDA",
   "fecha": "2026-11-06",
   "titulo": "Balance del III Encuentro Internacional Universitario de Internacionalización",
   "imagen": "img/menciones/instagram-uda-balance-encuentro.jpg",
   "url": "https://www.instagram.com/p/DfZ86gyoM1l/"
  },
  {
   "red": "linkedin",
   "autor": "José A. Ruiz San Román (UCM)",
   "fecha": "2026-10-31",
   "titulo": "Intensos días de trabajo en la Universidad del Azuay con el proyecto RIUDICC",
   "imagen": "img/menciones/linkedin-ucm-azuay.jpg",
   "url": "https://lnkd.in/p/eZX89ZDf"
  },
  {
   "red": "instagram",
   "autor": "UNICARIBE",
   "fecha": "2026-10-30",
   "titulo": "UNICARIBE fortalece su proyección internacional en el III Encuentro de la RIUDICC",
   "imagen": "img/menciones/instagram-unicaribe-encuentro.jpg",
   "url": "https://www.instagram.com/p/DfH2JAvlsW2/"
  },
  {
   "red": "instagram",
   "autor": "Elisa Elena González (UNICARIBE)",
   "fecha": "2026-10-30",
   "titulo": "El III Encuentro Internacional de RIUDICC, un espacio para compartir experiencias y fortalecer alianzas",
   "imagen": "img/menciones/instagram-elisa-gonzalez-encuentro.jpg",
   "url": "https://www.instagram.com/p/DfH96QNETdE/"
  },
  {
   "red": "facebook",
   "autor": "UNICACH",
   "fecha": "2026-10-27",
   "titulo": "UNICACH fortalece su proyección internacional a través de RIUDICC",
   "imagen": "img/menciones/facebook-unicach.jpg",
   "url": "https://www.facebook.com/share/p/1TbYktt5MF/"
  },
  {
   "red": "facebook",
   "autor": "Universidad del Azuay",
   "fecha": "2026-10-27",
   "titulo": "La movilidad académica y la investigación conjunta marcan la agenda de RIUDICC en Cuenca",
   "imagen": "img/menciones/facebook-uda.jpg",
   "url": "https://www.facebook.com/share/p/1MrE5X2R93/"
  },
  {
   "red": "instagram",
   "autor": "Universidad del Azuay",
   "fecha": "2026-10-27",
   "titulo": "La movilidad académica y la investigación conjunta marcan la agenda de RIUDICC en Cuenca",
   "imagen": "img/menciones/instagram-uda-oficial-cuenca.jpg",
   "url": "https://www.instagram.com/p/DfAvdSgmY-j/"
  },
  {
   "red": "instagram",
   "autor": "Relaciones Internacionales UDA",
   "fecha": "2026-10-24",
   "titulo": "III Encuentro Internacional Universitario de Internacionalización, del 27 al 29 de octubre",
   "imagen": "img/menciones/instagram-uda-encuentro.jpg",
   "posicion": "50% 30%",
   "url": "https://www.instagram.com/p/De4a5PhoL-D/"
  },
  {
   "red": "instagram",
   "fecha": "2026-11-14",
   "url": "https://www.instagram.com/p/DfusUK-CG4M/",
   "autor": "UPChiapas",
   "titulo": "Convocatoria de Becas 2026-2027 RIUDICC: primera formación para Ingeniería Ambiental y Sustentabilidad",
   "imagen": "img/menciones/instagram-upchiapas-convocatoria-becas-riudicc.jpg"
  },
  {
   "red": "instagram",
   "fecha": "2026-12-01",
   "url": "https://www.instagram.com/p/Dga5_XAGwYL/",
   "autor": "Relaciones Internacionales UDA y RIUDICC",
   "titulo": "La Universidad del Azuay recibe a 36 docentes de Humanidades de la USAC",
   "imagen": "img/menciones/instagram-uda-visita-usac-humanidades.jpg",
   "posicion": "center 40%"
  },
  {
   "red": "instagram",
   "fecha": "2026-12-04",
   "url": "https://www.instagram.com/p/Dgil0TrJjv3/",
   "autor": "Relaciones Internacionales UDA",
   "titulo": "Algo viene en camino: segunda convocatoria de Becas RIUDICC en la UDA",
   "imagen": "img/menciones/instagram-uda-segunda-convocatoria-becas.jpg"
  },
  {
   "red": "instagram",
   "fecha": "2026-12-09",
   "url": "https://www.instagram.com/p/Dgu6pNFkeOr/",
   "autor": "RIUDICC",
   "titulo": "La UNICACH visita la Universidad Politécnica de Chiapas",
   "imagen": "img/menciones/instagram-riudicc-unicach-visita-upchiapas.jpg"
  },
  {
   "red": "facebook",
   "autor": "UNICACH",
   "fecha": "2026-12-10",
   "url": "https://www.facebook.com/Unicach.Press/photos/d41d8cd9/1634996488658918/",
   "titulo": "Impulsa UNICACH la internacionalización de su comunidad: recibe el paquete de becas RIUDICC 2026-2027",
   "imagen": "img/menciones/facebook-unicach-entrega-becas.jpg"
  }
 ]
};

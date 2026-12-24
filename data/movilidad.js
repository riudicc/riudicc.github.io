/* Datos de movilidad que cada universidad de la red ha hecho públicos.
   - Solo cifras de un documento o página de la propia universidad, con su enlace en "url". Sin fuente, no se publica.
   - null = la fuente no da ese dato. No poner 0 en su lugar.
   - "cuenta" explica qué se contó (personas, estancias, solo Erasmus...). No sumar universidades entre sí.
   - "sin_datos": universidades de las que no se encontraron cifras públicas.
   - Al revisar los datos, cambiar "consultado".
   - Lo que va después del signo igual y antes del ";" final es JSON válido. */
window.MOVILIDAD_RED={
 "consultado": "2026-12-24",
 "filas": [
  {
   "institucion": "universidad_del_azuay",
   "periodo": "2025",
   "est_salen": 152,
   "est_llegan": 60,
   "per_salen": 10,
   "per_llegan": 11,
   "cuenta": {
    "es": "Estancias (una persona puede contar más de una vez)",
    "en": "Stays (one person may count more than once)",
    "it": "Soggiorni (una persona può contare più volte)",
    "fr": "Séjours (une personne peut compter plusieurs fois)"
   },
   "fuente": "Universidad del Azuay, Informe de movilidad 2024-2025",
   "url": "https://international.uazuay.edu.ec/sites/international.uazuay.edu.ec/files/public/2026-10/Informe_Movilidad_2024_2025.pdf",
   "fecha_fuente": "2026-05",
   "nota": {
    "es": "Según el informe, los datos de docentes están incompletos.",
    "en": "According to the report, staff data are incomplete.",
    "it": "Secondo il rapporto, i dati sui docenti sono incompleti.",
    "fr": "Selon le rapport, les données sur les enseignants sont incomplètes."
   }
  },
  {
   "institucion": "universidad_del_azuay",
   "periodo": "2024",
   "est_salen": 136,
   "est_llegan": 56,
   "per_salen": 26,
   "per_llegan": 33,
   "cuenta": {
    "es": "Estancias (una persona puede contar más de una vez)",
    "en": "Stays (one person may count more than once)",
    "it": "Soggiorni (una persona può contare più volte)",
    "fr": "Séjours (une personne peut compter plusieurs fois)"
   },
   "fuente": "Universidad del Azuay, Informe de movilidad 2024-2025",
   "url": "https://international.uazuay.edu.ec/sites/international.uazuay.edu.ec/files/public/2026-10/Informe_Movilidad_2024_2025.pdf",
   "fecha_fuente": "2026-05",
   "nota": {
    "es": "Según el informe, los datos de docentes están incompletos.",
    "en": "According to the report, staff data are incomplete.",
    "it": "Secondo il rapporto, i dati sui docenti sono incompleti.",
    "fr": "Selon le rapport, les données sur les enseignants sont incomplètes."
   }
  },
  {
   "institucion": "universidad_politecnica_salesiana",
   "periodo": "2025",
   "est_salen": 27,
   "est_llegan": 30,
   "per_salen": 117,
   "per_llegan": 19,
   "cuenta": {
    "es": "Personas",
    "en": "People",
    "it": "Persone",
    "fr": "Personnes"
   },
   "fuente": "Universidad Politécnica Salesiana, Informe del Rector 2025, tabla 31",
   "url": "https://www.ups.edu.ec/documents/20121/3356252/Informe+del+Rector+2025.pdf",
   "fecha_fuente": ""
  },
  {
   "institucion": "universidad_politecnica_salesiana",
   "periodo": "2024",
   "est_salen": 33,
   "est_llegan": 5,
   "per_salen": 75,
   "per_llegan": 2,
   "cuenta": {
    "es": "Personas",
    "en": "People",
    "it": "Persone",
    "fr": "Personnes"
   },
   "fuente": "Universidad Politécnica Salesiana, Informe del Rector 2025, tabla 31",
   "url": "https://www.ups.edu.ec/documents/20121/3356252/Informe+del+Rector+2025.pdf",
   "fecha_fuente": ""
  },
  {
   "institucion": "universita_studi_messina",
   "periodo": "2024/25",
   "est_salen": 396,
   "est_llegan": 176,
   "per_salen": null,
   "per_llegan": null,
   "cuenta": {
    "es": "Estudiantes Erasmus",
    "en": "Erasmus students",
    "it": "Studenti Erasmus",
    "fr": "Étudiants Erasmus"
   },
   "fuente": "Università degli Studi di Messina, PIAO 2026, p. 5",
   "url": "https://www.unime.it/sites/default/files/2026-02/PIAO%202026.pdf",
   "fecha_fuente": "2026"
  },
  {
   "institucion": "universidad_complutense_madrid",
   "periodo": "2024/25",
   "est_salen": null,
   "est_llegan": 2052,
   "per_salen": null,
   "per_llegan": null,
   "cuenta": {
    "es": "Estudiantes previstos para el curso: 1,632 por Erasmus+ y 420 por convenios",
    "en": "Students expected for the year: 1,632 through Erasmus+ and 420 through agreements",
    "it": "Studenti previsti per l'anno: 1,632 con Erasmus+ e 420 con accordi",
    "fr": "Étudiants prévus pour l'année : 1,632 par Erasmus+ et 420 par conventions"
   },
   "fuente": "Universidad Complutense de Madrid, Tribuna Complutense, 23 de enero de 2025",
   "url": "https://tribuna.ucm.es/news/mas-de-650-estudiantes-internacionales-se-incorporan-a-las-aulas-complutense-en-el-segundo-semestre",
   "fecha_fuente": "2025-01-23"
  },
  {
   "institucion": "universidad_ciencias_artes_chiapas",
   "periodo": "2025",
   "est_salen": 9,
   "est_llegan": null,
   "per_salen": null,
   "per_llegan": null,
   "cuenta": {
    "es": "Estudiantes en movilidad internacional hasta el 14 de octubre",
    "en": "Students on international mobility up to 14 October",
    "it": "Studenti in mobilità internazionale fino al 14 ottobre",
    "fr": "Étudiants en mobilité internationale jusqu'au 14 octobre"
   },
   "fuente": "UNICACH, nota de prensa, 14 de octubre de 2025",
   "url": "https://prensa.unicach.mx/note.php?v=MTgyNQ%3D%3D",
   "fecha_fuente": "2025-10-14"
  },
  {
   "institucion": "universidad_autonoma_santo_domingo",
   "periodo": "2018–2026",
   "est_salen": 24,
   "est_llegan": null,
   "per_salen": 49,
   "per_llegan": 13,
   "cuenta": {
    "es": "86 movilidades registradas: 73 de salida y 13 de llegada. Datos provisionales",
    "en": "86 registered mobilities: 73 outgoing and 13 incoming. Provisional data",
    "it": "86 mobilità registrate: 73 in uscita e 13 in entrata. Dati provvisori",
    "fr": "86 mobilités enregistrées : 73 sortantes et 13 entrantes. Données provisoires"
   },
   "fuente": "Micro-observatorio de movilidad de la UASD (más información)",
   "url": "https://riudicc-uasd.pages.dev/#observatorio",
   "fecha_fuente": "2026-11-07",
   "nota": {
    "es": "Todavía no hay registros de estudiantes que llegan",
    "en": "No incoming students recorded yet",
    "it": "Non ci sono ancora registrazioni di studenti in entrata",
    "fr": "Aucun étudiant entrant enregistré pour l'instant"
   }
  }
 ],
 "sin_datos": [
  "universidad_san_carlos_guatemala",
  "universidad_valle_guatemala",
  "universidad_politecnica_chiapas",
  "universidad_caribe_unicaribe"
 ]
};

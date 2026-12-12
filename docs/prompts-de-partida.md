# CP2 · Prompts de partida (Instruments Lab)

Todos los prompts siguen la misma estructura: **rol, contexto, tarea, formato, restricciones y criterios de calidad**. Cada uno se lanza en su herramienta. El resultado y los ajustes se registran en la bitácora.

---

## 0. Clasificación e instrumentos (versión 2, adaptada a la clasificación del profesor)

El criterio tiene dos niveles. Así el alumnado razona igual en cualquier caso:
1. **¿Qué vibra?** Da la **familia**: el aire en el viento, una cuerda en la cuerda, el propio cuerpo o una membrana en la percusión, y un circuito electrónico (que hace vibrar la membrana del altavoz) en los electrófonos.
2. **¿Cómo se pone a vibrar?** Da la **subfamilia**: bisel, caña simple, caña doble o labios; frotada, pulsada o percutida; idiófono o membranófono.

| Familia · subfamilia (cómo vibra) | Teoría | Laboratorio: trampas | Sorpresa (no sale en la teoría) |
|---|---|---|---|
| **Wind · Woodwind · Bevelled mouthpiece** (bisel): el aire choca contra un filo | recorder | **flute** (trampa: es de metal, pero es madera-bisel) | — |
| **Wind · Woodwind · Single reed** (caña simple) | clarinet | **saxophone** (trampa: es de metal, pero tiene caña simple) | — |
| **Wind · Woodwind · Double reed** (caña doble) | oboe, bassoon | — | **dulzaina** (Aragón) |
| **Wind · Brass** (metal): vibran los labios en la boquilla | trumpet, trombone | — | — |
| **Strings · Bowed** (frotada) | violin, cello | — | **zanfona** (rueda que frota las cuerdas) |
| **Strings · Plucked** (pulsada) | guitar, harp | **electric guitar** (trampa: tiene cables y altavoz, pero vibran las cuerdas; es un cordófono amplificado) | sitar |
| **Strings · Struck** (percutida) | — | **piano** (trampa: tiene teclas, pero un macillo golpea la cuerda) | salterio / cimbalom |
| **Percussion · Idiophones** (vibra el cuerpo) | xylophone, triangle | **cajón** (trampa: parece un tambor, pero vibra la caja de madera), cymbals | kalimba |
| **Percussion · Membranophones** (vibra una membrana tensa) | timpani, bass drum | — | djembe |
| **Electrophones** (el sonido se genera o se transforma con un circuito electrónico y sale por un altavoz) | synthesizer, electric piano | — | theremin |

Las trampas obligan a usar el criterio y no el material, la forma o los botones. En las sorpresas entran instrumentos tradicionales poco conocidos por el alumnado: la dulzaina, típica de Aragón, que conecta con su entorno, y la zanfona, de origen medieval europeo.

---

## 1. NotebookLM: textos de la app, glosario, feedback y guion del vídeo (versión 2, adaptada a la app ya montada)

Hay dos versiones del prompt. Se usa una de las dos, según las fuentes.

### 1A. Con el libro de texto como fuente

**Fuentes del cuaderno:** el tema de instrumentos del libro de texto de 1.º ESO (PDF o fotos de las páginas).

**Prompt:**

```
Actúa como profesor de Música de 1.º de ESO en un programa bilingüe (inglés como lengua vehicular, nivel A1-A2 del MCER) y como diseñador de contenidos multimedia.

CONTEXTO: estoy creando "Instruments Lab", una web app para que mi alumnado aprenda a clasificar los instrumentos con un criterio en dos pasos: 1) WHAT VIBRATES? da la familia (el aire → wind; una cuerda → strings; el propio cuerpo o una membrana → percussion; un circuito electrónico que hace vibrar un altavoz → electrophones) y 2) HOW DO WE MAKE IT VIBRATE? da la subfamilia (wind: woodwind con bevelled mouthpiece, single reed o double reed, y brass con los labios; strings: bowed, plucked y struck; percussion: idiophones y membranophones). La mitad de mis 42 alumnos falló esta pregunta en el examen porque memorizan listas en lugar de aplicar el criterio, y se confunden con el material (la flauta y el saxofón son de metal pero son viento madera) o con la forma de tocar (el piano tiene teclas pero es cuerda percutida). La app tiene una parte de teoría con diagramas animados, un laboratorio con instrumentos trampa y sorpresa, y un glosario.

TAREA: redacta estos textos, en este orden y con estos encabezados:

A. INICIO: 2 frases que presenten las dos preguntas "What vibrates?" (da la familia) y "How do we make it vibrate?" (da la subfamilia).

B. FAMILIAS Y SUBFAMILIAS: para cada familia (Wind, Strings, Percussion, Electrophones), 1 frase de qué vibra. Para cada subfamilia (Woodwind: bevelled mouthpiece; Woodwind: single reed; Woodwind: double reed; Brass; Bowed; Plucked; Struck; Idiophones; Membranophones), 1 frase de cómo se pone a vibrar.

C. TARJETAS DE LA TEORÍA: para cada instrumento [recorder, clarinet, oboe, bassoon, trumpet, trombone, violin, cello, guitar, harp, xylophone, triangle, drum, timpani, bass drum (de batería, con pedal), synthesizer, electric piano]:
   WHAT: qué vibra (máx. 8 palabras)
   HOW: cómo se pone a vibrar (máx. 12 palabras)

D. LABORATORIO: para cada instrumento trampa [flute, saxophone, electric guitar (cordófono amplificado), piano, cajón, cymbal] y sorpresa [dulzaina, hurdy-gurdy/zanfona, sitar, hammered dulcimer/salterio, kalimba, djembe, theremin]:
   CLASS: familia y subfamilia correctas
   WHAT / HOW: como en C
   ERROR: el error más probable del alumno (p. ej., fijarse en el material)
   FEEDBACK: 1-2 frases que expliquen POR QUÉ se equivoca y lo devuelvan al criterio (p. ej., "You thought of the material (metal), but look at what vibrates: a single reed…")
   FACT: solo para las sorpresas, 1 dato cultural breve (origen, uso)

E. GLOSARIO: 20-25 términos clave en inglés con su traducción al castellano (vibrate, woodwind, brass, bevelled mouthpiece, reed, single reed, double reed, mouthpiece, bow, rub, pluck, strike, hammer, idiophone, membrane, membranophone, electrophone, loudspeaker, amplifier…).

F. GUION DEL VÍDEO: unos 2 minutos. Introducción y 4 capítulos (wind, strings, percussion, electrophones) de 25-30 segundos, cada uno con sus subfamilias, y un cierre con la pregunta "What vibrates here?" sobre un instrumento.

FORMATO: inglés A1-A2 (frases cortas, presente simple, vocabulario frecuente). Debajo de cada texto en inglés, su versión en castellano en una línea aparte que empiece por "ES:". Respeta los encabezados y las etiquetas (WHAT, HOW, CLASS, ERROR, FEEDBACK, FACT) para poder pasar los textos a la app sin reescribirlos.

RESTRICCIONES: usa SOLO las fuentes de este cuaderno. Mantén la clasificación del libro. Si un dato no aparece en las fuentes, escribe [NO EN FUENTES] en lugar de inventarlo (ocurrirá con varios instrumentos sorpresa). Cita la página o la fuente de cada definición. Textos breves: se leen en el móvil.
```

### 1B. Sin el libro: NotebookLM busca las fuentes

Esta versión tiene dos pasos, porque el chat de NotebookLM no busca en internet: las fuentes se añaden antes con la función **Descubrir fuentes** (o **Deep Research**).

**Paso 1 · Búsqueda de fuentes.** Pega esta consulta en *Descubrir fuentes* / *Deep Research*:

```
Classification of musical instruments for secondary school students: what vibrates in each instrument family (wind/aerophones, strings/chordophones, percussion: idiophones and membranophones, electrophones) and how the vibration is produced (bevelled mouthpiece/edge, single reed, double reed, lips/brass; bowed, plucked and struck strings). Include reliable sources from music museums, universities, encyclopedias and educational institutions, and information about these instruments: flute, saxophone, electric guitar, piano, cajón, cymbal, dulzaina, hurdy-gurdy, sitar, hammered dulcimer, kalimba, djembe and theremin.
```

**Antes de seguir, revisa las fuentes encontradas:** quédate con museos (p. ej., museos de instrumentos musicales), universidades, enciclopedias y webs educativas; quita blogs comerciales, tiendas y foros. Si falta alguna sorpresa (sobre todo la dulzaina o la zanfona), busca una fuente específica y añádela.

**Paso 2 · Prompt en el chat del cuaderno:**

```
Actúa como profesor de Música de 1.º ESO bilingüe (inglés A1-A2) y experto en organología.

CONTEXTO: creo "Instruments Lab", una web app para clasificar instrumentos en dos pasos: 1) WHAT VIBRATES? da la familia (aire → wind; cuerda → strings; cuerpo o membrana → percussion; circuito y altavoz → electrophones). 2) HOW? da la subfamilia (bevelled mouthpiece, single reed, double reed, brass; bowed, plucked, struck; idiophones, membranophones). Usa SIEMPRE esta clasificación escolar. Si una fuente usa otra (p. ej., Hornbostel-Sachs), marca [CLASIFICACIÓN DISTINTA EN LA FUENTE].

TAREA, con estos encabezados:
A. INICIO: 2 frases sobre las dos preguntas.
B. FAMILIAS Y SUBFAMILIAS: 1 frase de qué vibra o cómo vibra cada una.
C. TEORÍA: para recorder, clarinet, oboe, bassoon, trumpet, trombone, violin, cello, guitar, harp, xylophone, triangle, drum, timpani, bass drum (de batería), synthesizer y electric piano: WHAT (máx. 8 palabras) y HOW (máx. 12).
D. LABORATORIO: para flute, saxophone, electric guitar, piano, cajón, cymbal, dulzaina, hurdy-gurdy, sitar, hammered dulcimer, kalimba, djembe y theremin: CLASS, WHAT, HOW, ERROR (error más probable) y FEEDBACK (1-2 frases sobre por qué se equivoca). En los 7 últimos, también FACT (1 dato cultural).
E. GLOSARIO: 20-25 términos inglés-castellano.
F. GUION DE VÍDEO: unos 2 minutos, una introducción y 4 capítulos (uno por familia), con la pregunta final "What vibrates here?".

FORMATO: inglés A1-A2, frases cortas. Debajo de cada texto, una línea "ES:" con la traducción. Respeta los encabezados y las etiquetas.

RESTRICCIONES: usa solo las fuentes del cuaderno y cítalas. Si no encuentras un dato, escribe [NO EN FUENTES]. Si las fuentes se contradicen, escribe [FUENTES EN DESACUERDO].
```

**Para revisar:** con fuentes de internet hay más riesgo de errores y de términos que no coinciden con los del libro. Hay que comprobar sobre todo los avisos [CLASIFICACIÓN DISTINTA EN LA FUENTE] y los datos culturales de las sorpresas.

---

## 2. Gemini: ilustraciones de base (opcional, según cómo queden los diagramas)

**Prompt** (uno por instrumento; cambia [INSTRUMENTO] y [PARTE QUE VIBRA]):

```
Crea una ilustración de un/una [INSTRUMENTO] para una app educativa de Música para alumnado de 12 años.

Estilo: ilustración vectorial plana, limpia y amable; trazo uniforme; paleta reducida (azul petróleo, mostaza, coral y gris claro); fondo blanco liso; el instrumento centrado, ocupando el 70 % de la imagen.

Requisitos: proporciones y elementos REALES del instrumento (número de cuerdas, llaves, parches, etc.); sin personas, sin texto, sin marcas de agua; formato cuadrado 1:1. La parte que vibra debe verse con claridad: [PARTE QUE VIBRA].
```

**Para revisar:** las imágenes generadas suelen fallar en el número de cuerdas, la posición de las llaves o la forma de la boquilla. Hay que comprobarlas con el libro.

---

## 3. Claude Code: diagramas animados y web app

**Prompt:**

```
Actúa como desarrollador front-end y diseñador instruccional experto en la teoría cognitiva del aprendizaje multimedia de Mayer.

CONTEXTO: "Instruments Lab" es una web app para alumnado bilingüe de 1.º ESO (inglés A1-A2 con apoyo en castellano). Se abre desde Google Classroom con un enlace, en móvil, tablet u ordenador. Objetivo: que clasifiquen cualquier instrumento aplicando el criterio "What vibrates? → How do we make it vibrate?" (familias wind/strings/percussion/electrophones y sus subfamilias), incluso los que no conocen. No tenemos instrumentos en el aula.

TAREA:
1. Diagramas animados (SVG + CSS/JS) de cada instrumento de la lista: al pulsar ▶ se reproduce el sonido real y SOLO la parte que vibra se anima (la columna de aire ondula dentro del tubo y el aire choca en el bisel, la caña o los labios oscilan, las cuerdas vibran tras el arco, el dedo o el macillo, la membrana late, el cuerpo del idiófono tiembla, en los electrófonos la señal recorre el circuito y vibra la membrana del altavoz). Con etiqueta "This vibrates!" junto a esa parte.
2. Parte 1 · Theory: vídeo de entrada + una tarjeta por familia y subfamilia con diagrama animado, texto breve, narración y botón ES. Glosario siempre accesible.
3. Parte 2 · Lab (≈20 min): para cada instrumento, (a) el alumno predice en dos pasos (qué vibra → familia; cómo vibra → subfamilia), (b) ve y oye la animación, (c) recibe feedback que explica su error, (d) al final, instrumentos sorpresa. Resumen de aciertos que se pueda capturar o copiar para Classroom.

PRINCIPIOS DE MAYER QUE DEBE CUMPLIR: coherencia (nada decorativo que distraiga), señalización (destacar solo lo que vibra), modalidad (explicación narrada en lugar de mucho texto), redundancia (no repetir en pantalla el texto completo que se narra; subtítulos opcionales), contigüidad espacial y temporal (etiqueta junto a la parte, sonido a la vez que la animación), segmentación (bloques cortos que avanza el alumno), preentrenamiento (glosario antes del laboratorio), personalización y voz (voz humana del profesor, tono cercano).

FORMATO: un único index.html autocontenido con los recursos en carpetas; diseño responsive pensado primero para móvil; accesible (contraste, botones táctiles grandes, textos alternativos, subtítulos para usarlo sin sonido).

RESTRICCIONES: sin inicio de sesión ni datos personales del alumnado; los textos se toman SOLO del documento revisado de NotebookLM; los sonidos, de grabaciones reales con licencia libre (Wikimedia Commons / Freesound), citando la autoría.
```

---

## 4. HyperFrames: vídeo «What vibrates?»

**Prompt:**

```
Crea un vídeo de unos 2 minutos en 16:9 a partir de los diagramas animados de Instruments Lab, con la misma paleta y estilo.
Estructura: introducción (≈15 s, preguntas "What vibrates?" y "How do we make it vibrate?") + 4 capítulos de ≈25-30 s (wind, strings, percussion, electrophones) con sus subfamilias. En cada capítulo: aparece el instrumento, se anima la parte que vibra sincronizada con su sonido real, rótulo breve con la familia y la subfamilia, y termina con la pregunta "What vibrates here?" en pantalla (punto de pausa para la app).
Audio: narración del guion de NotebookLM con la voz del profesor (archivos de Voice Studio) + sonido real del instrumento bajo la voz.
Exporta el vídeo completo y cada capítulo por separado (clips para la teoría), con subtítulos en inglés (.vtt).
```

---

## 5. Voice Studio: narración con la voz clonada del profesor

**Entrada:** el guion revisado de NotebookLM (apartado 5), un archivo por bloque.

**Ajustes:** inglés y ritmo pausado (alumnado A1-A2), con pausas tras cada pregunta. Un archivo por capítulo del vídeo y por tarjeta de la teoría.

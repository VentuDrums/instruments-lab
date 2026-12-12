# CP2 · Bitácora del proceso

Cada paso queda registrado con la herramienta, el prompt literal, el resultado y la decisión humana. Esta bitácora sirve de base para los apartados 03 (proceso y revisión humana) y 05 (declaración de uso de IA) del formulario.

---

## Paso 1 · Construcción de la idea (09/12/2026)

- **Herramienta:** Claude (Claude Code, escritorio), en diálogo guiado. La IA no redacta: hace preguntas y señala las trampas; el profesor escribe la frase.
- **Marco:** el vídeo de la profesora «Construyendo proyectos de innovación educativa», con sus preguntas por qué / cómo / qué y la exigencia de una necesidad real, importante, específica y cuantificada.
- **Iteraciones de la necesidad:** cuatro versiones del profesor.
  1. **La primera metía la solución en la necesidad** («necesita un material interactivo…»). Se corrige quitando el producto.
  2. **La segunda no estaba cuantificada** («los resultados sugieren…»). Se añade el dato: la mitad de 42 alumnos.
  3. **La tercera dejaba un hueco:** el alumnado podía memorizar la lista en lugar de aplicar el criterio. Se añade «aplicando el criterio de qué vibra» y, por decisión del profesor, «incluso a instrumentos que no conocen».
  4. **La cuarta, recortada, es la versión aprobada.**
- **Iteraciones de la solución:** tres versiones del profesor. Se añadió «sin tener uno real delante», que es la barrera y la innovación, y «comprobar al instante si acierta». El final se igualó con el de la necesidad para que casen sin hueco.
- **Decisiones humanas:**
  - El tema, a partir de su experiencia en el aula.
  - La causa conceptual, comprobada con la pregunta «¿se acabaría el problema en castellano?» (no).
  - La secuencia: predecir y comprobar, un feedback que explica el error y un instrumento sorpresa.
  - El producto, «Instruments Lab»: una web app enlazada desde Classroom, en inglés con apoyo en castellano, con teoría consultable y un laboratorio de 20 minutos.
- **Resultado:** el apartado «Construcción de la idea» de `CP2 - Trabajo completo.md`.

## Paso 2 · Elección de herramientas (09/12/2026)

- **Propuesta inicial de la IA:** NotebookLM, Gemini, ElevenLabs, Claude, bancos de sonido libres y un experimento con sonido generado por IA.
- **Cambios del profesor:**
  - **Voz:** Voice Studio (local), con su propia voz clonada, en lugar de ElevenLabs.
  - **Diagramas:** animados y programados con Claude Code, de forma que se ve vibrar la parte que suena al pulsar play.
  - **Vídeo:** se añade vídeo programado con HyperFrames.
  - **Experimento:** se descarta el de sonido generado por IA.
- **Prompts de partida (versión 1):** se escriben con la estructura rol, contexto, tarea, formato, restricciones y criterios de calidad. Están en `CP2 - Prompts de partida.md`.
- **Corrección del profesor:** la versión 1 usaba Hornbostel-Sachs (5 grupos, con electrófonos). El profesor trabaja con la clasificación por familias del aula: viento (madera de bisel, caña simple y caña doble; metal), cuerda (frotada, pulsada y percutida) y percusión (idiófonos y membranófonos).
- **Versión 2 de los prompts:**
  - El criterio pasa a tener dos niveles: «¿qué vibra?» da la familia y «¿cómo se pone a vibrar?» da la subfamilia.
  - Se quitan los electrófonos.
  - Trampas nuevas: la flauta y el saxofón, que son de metal pero de viento madera.
  - Instrumentos sorpresa aragoneses: la dulzaina y la zanfona.
- **Versión 3 de los prompts, a petición del profesor:**
  - El bisel se llama «bevelled mouthpiece», que es el término que usa en clase.
  - Vuelven los electrófonos como cuarta familia: teoría con el sintetizador y el piano eléctrico, y el theremín como instrumento sorpresa.
  - El vídeo pasa a tener 4 capítulos.
- **Guitarra eléctrica:** el profesor la clasifica como cordófono amplificado. Entra en el laboratorio como trampa, porque tiene cables y altavoz pero lo que vibra son las cuerdas.
- **Necesidad:** se ajusta al criterio de dos pasos añadiendo «y cómo se pone a vibrar». Propuesta de la IA, aprobada por el profesor.
- **Vídeo:** el profesor pide combinar las tres opciones: vídeo de entrada, vídeo interactivo y clips por grupo. Se resuelve con una sola producción con tres usos.

## Paso 3 · Prototipo de los diagramas animados (09/12/2026)

- **Herramienta:** Claude Code. Se lanza la tarea 1 del prompt 3 sobre cuatro instrumentos, uno por familia: recorder, violin, drum y synthesizer.
- **Resultado:** `Instruments Lab/prototipo-diagramas.html`. Son diagramas SVG animados con JavaScript: al pulsar ▶ solo se mueve la parte que vibra y aparece la etiqueta «This vibrates!». Aplica los principios de señalización, coherencia y contigüidad.
- **Revisión en el navegador, iteración 1. Errores detectados y corregidos:**
  - **Flauta dulce:** las partículas de aire salían por debajo del tubo, lo que es físicamente incorrecto. Se limita el desvío: el aire sale por la ventana del bisel o entra en el tubo.
  - **Violín:** el arco estaba paralelo a las cuerdas y encima de ellas, algo que no ocurre al tocar. Se coloca cruzando las cuerdas y moviéndose a lo largo de su eje.
- **Pendiente:** los sonidos reales y la validación del profesor.

## Paso 4 · Rediseño visual con la skill frontend-design (09/12/2026)

- **Petición del profesor:** mejorar el diseño con una skill de diseño. Elige frontend-design para el borrador e impeccable para el pulido final.
- **Diagnóstico de la v1:** el fondo crema y el acento coral son un estilo genérico de página generada por IA. La v1 se conserva en `prototipo-diagramas-v1.html`.
- **Decisiones de diseño de la v2:**
  - **Un color por familia** (viento azul, cuerda ámbar, percusión roja, electrófonos violeta). Codifica información: la parte que vibra se dibuja con el color de su familia y el resto queda en gris. Refuerza los principios de señalización y coherencia.
  - **Tipografía:** Bricolage Grotesque para los títulos y Atkinson Hyperlegible para el texto. Esta última está diseñada para la legibilidad con baja visión, lo que suma accesibilidad e inclusión.
  - **Sin la «cromática de plantilla»:** nada de etiquetas en mayúsculas ni separadores con puntos medios. Los pasos 1 y 2 se numeran porque son una secuencia real.
  - **Apoyo en castellano** detrás de un botón ES, para evitar la redundancia en pantalla.
- **Revisión en el navegador, iteración 2:** el botón de play tapaba la baqueta del tambor y el altavoz del sintetizador. Se mueve junto al nombre del instrumento.
- **Corrección del profesor, iteración 3:** la baqueta tiene que estar arriba y golpear de arriba abajo. La v2 la giraba desde un lateral, y así no se toca un tambor. Ahora la baqueta está sobre la membrana: sube despacio y baja rápido, y la membrana vibra en el momento del contacto (contigüidad temporal).
- **Corrección del profesor, iteración 4:**
  - **Baqueta:** la iteración 3 seguía sin ser natural, porque la baqueta se deslizaba en línea recta. Ahora el extremo de la mano queda abajo, junto al tambor, y la punta sube en arco con un giro de muñeca y cae sobre la membrana.
  - **Mensaje:** «This vibrates: ___» pasa a ser «In this case, ___ vibrates», que se lee como una frase completa y presenta el ejemplo como un caso del criterio.
## Paso 5 · Pulido con la skill impeccable: animate y polish (09/12/2026)

- **Petición del profesor:** que los diagramas se vean más parecidos al instrumento real y los movimientos sean más fluidos. La v2 se conserva en `prototipo-diagramas-v2.html`.
- **Guías aplicadas:**
  - *animate:* la animación debe explicar el estado; un único momento protagonista; respetar el movimiento reducido; pausar las animaciones fuera de pantalla.
  - *craft-floor:* entre sus prohibiciones está la barra de color en un solo lado de una caja redondeada, así que el borde superior de color pasa a un borde completo teñido.
- **Diagramas más detallados:**
  - **Flauta dulce:** pico, ventana y bisel, uniones, agujeros en perspectiva y campana.
  - **Violín:** filete, efes, cordal, diapasón, clavijero y voluta.
  - **Tambor:** casco con volumen, aros, tensores y afinadores.
  - **Sintetizador:** teclas negras con el patrón real, potenciómetros, pantalla y altavoz con cono y tapa central.
  - **Comunes:** sombra suave en el suelo; las partes que no vibran, en gris con degradado.
- **Movimiento basado en la física:**
  - **Flauta dulce:** el aire se dibuja con partículas que oscilan a lo largo del tubo, que es una onda longitudinal: se mueven más en los extremos y menos en el centro. El chorro de aire oscila contra el bisel.
  - **Violín:** cada cuerda vibra como una onda estacionaria con extremos fijos, con su «estela» (la envolvente) como se ve en una cuerda real, y el arco hace pasadas largas a lo largo de su vara.
  - **Tambor:** golpe con rebote, subida que frena, pausa y caída que acelera como por gravedad. La membrana tiene una vibración amortiguada y anillos que se flexionan.
  - **Sintetizador:** la onda aparece en la pantalla, la señal viaja por el cable, el cono vibra y salen ondas de sonido.
- **Fluidez técnica:**
  - Los elementos se crean una sola vez y no se reconstruyen en cada fotograma.
  - Hay una envolvente de entrada y salida: al parar, el movimiento se apaga suavemente en lugar de cortarse.
  - El bucle de animación se duerme cuando nada suena y se pausa fuera de pantalla.
  - Con el movimiento reducido activado, la amplitud y la velocidad son menores, pero se mantienen los mensajes.
- **Verificación:** probado en el navegador en ancho de móvil, sin errores de consola. Se comprueba con datos que la baqueta recorre su arco completo.
- **Correcciones del profesor, iteración 5:**
  - **Violín:** no parecía un violín. Se redibuja con la caja de abajo más ancha que la de arriba, la cintura en C con sus puntas y una mentonera. Las efes van a los lados de las cuerdas junto al puente, como en la vista desde arriba, y el puente pasa a su sitio, entre las efes. Solo vibra el tramo de cuerda entre el puente y la cejilla; el tramo entre el cordal y el puente queda quieto. El arco frota entre el puente y el diapasón.
  - **Flauta dulce:** las partículas se veían como algo que se expande y se contrae, no como una vibración. Se sustituyen por una onda de vibración que recorre la columna de aire, con su envolvente tenue, y que se suaviza en los extremos.
## Paso 6 · Ampliación a todos los instrumentos de la teoría (09/12/2026)

- **Decisión del profesor:** da el visto bueno a los cuatro diagramas pulidos («Sí, adelante») para hacer el resto con el mismo estilo.
- **Decisión técnica:**
  - Se crea un motor común (`lab-engine.js`) con animaciones reutilizables según lo que vibra:
    - el aire, con la onda dentro del tubo y el chorro contra el bisel;
    - la lengüeta, sea caña simple o doble;
    - los labios;
    - las cuerdas: frotadas, rasgueadas o pulsadas una a una;
    - la membrana con su vibración amortiguada;
    - el cuerpo del idiófono;
    - el altavoz.
  - La baqueta, la maza y la varilla usan la misma curva de golpe con rebote.
  - Cada instrumento es solo un dibujo y una configuración (`instruments-theory.js`), así todos se mueven igual y añadir uno nuevo es rápido.
  - Página: `teoria-diagramas.html`.
- **Instrumentos añadidos (13):** clarinet, oboe, bassoon, trumpet, trombone, cello, guitar, harp, xylophone, triangle, timpani, bass drum y electric piano. Junto con recorder, violin, drum y synthesizer, son 17.
- **Detalles de diseño ligados al criterio:**
  - **Viento:** en todos vibra el aire del tubo, y además se mueve lo que lo pone a vibrar: en el clarinete la caña simple; en el oboe y el fagot las dos cañas, en sentidos opuestos; en la trompeta y el trombón los labios.
  - **Cuerdas:** solo vibra el tramo de cuerda que suena. La guitarra se rasguea con púa y en el arpa se pulsan las cuerdas una a una.
  - **Xilófono:** las láminas descansan sobre sus puntos de apoyo (nodos) y solo vibra la lámina golpeada.
- **Verificación:**
  - Revisados los 17 diagramas en ancho de móvil, sin errores de consola.
  - Al pulsar stop, todos se detienen.
  - Se corrigen dos etiquetas que se solapaban: «endpin» en el violonchelo y «signal» en el piano eléctrico.
- **Corrección del profesor, iteración 6:** «el bombo mejor que sea un pedal de bombo como el de la batería».
  - El bombo de concierto, golpeado con una maza de mano, se sustituye por el bombo de batería con pedal.
  - **Movimiento:** el pie pisa la plancha del pedal y la maza gira sobre su eje, golpea el parche y vuelve atrás. El parche vibra y se va apagando.
  - **Textos:** *How?* pasa a ser «We hit it with a pedal beater».
  - **Motivo:** el alumnado lo conoce de la batería; es más cercano que el bombo de orquesta.
## Paso 7 · Instrumentos trampa del laboratorio (09/12/2026)

- **Instrumentos (6):** flute, saxophone, electric guitar, piano, cajón y cymbal. Página: `laboratorio-trampas.html`, con dibujos en `instruments-traps.js` y el mismo motor.
- **Diseño ligado al error que provoca cada trampa:**
  - **Flauta travesera:** el chorro de aire entra por el agujero de la embocadura y choca contra su borde, el bisel. Así se ve que funciona igual que la flauta dulce, aunque sea de metal.
  - **Saxofón:** se mueve la caña simple de la boquilla, como en el clarinete, aunque sea de metal.
  - **Guitarra eléctrica:**
    - primero vibran las cuerdas, rasgueadas con púa, y después la señal va por el cable al amplificador;
    - el altavoz también se mueve, porque es lo que pasa en realidad, pero el mensaje dice que vibran las cuerdas;
    - el aviso explica que el amplificador solo hace que suene más fuerte (cordófono amplificado).
  - **Piano:**
    - se dibuja en corte para ver el interior: la tecla baja, el macillo sube y golpea la cuerda, y la cuerda vibra y se va apagando;
    - las teclas se mueven, pero en gris, porque no vibran.
  - **Cajón:**
    - la mano golpea la tapa y vibra toda la caja de madera, que va en el color de la percusión; no hay membrana;
    - se quita un agujero que se había dibujado en el lateral, porque en el cajón real está detrás.
  - **Platillo:** suspendido en su soporte, la baqueta golpea el borde y el plato entero oscila y vibra.
- **Novedad en la tarjeta:** un recuadro «Watch out!» que explica en una frase por qué el instrumento engaña, con su traducción en la línea ES.
  - **Pendiente para la app:** en el laboratorio este recuadro tendrá que salir *después* de que el alumno responda, como feedback, no antes.
- **Verificación:** revisados los seis en ancho de móvil, sin errores de consola; la página de teoría sigue funcionando con el motor modificado.
- **Corrección del profesor, iteración 7:** «Podemos hacer mejor el piano».
  - **Problema:** el corte interior no se reconocía como un piano.
  - **Cambio:**
    - Se dibuja por fuera un piano de cola reconocible, con la tapa levantada, el atril, las patas y los pedales.
    - Una lupa conecta un punto del interior con un círculo ampliado. Dentro se ve el mecanismo: la tecla baja, el macillo gira y golpea la cuerda por debajo, y la cuerda vibra y se va apagando.
  - **Principios de Mayer:**
    - *Señalización:* la lupa y las líneas discontinuas dirigen la mirada.
    - *Contigüidad espacial:* las etiquetas «key», «hammer» y «string» van junto a cada pieza.
## Paso 8 · Instrumentos sorpresa del laboratorio (09/12/2026)

- **Instrumentos (7):** dulzaina, hurdy-gurdy (zanfona), sitar, hammered dulcimer (salterio), kalimba, djembe y theremin.
  - Página: `laboratorio-sorpresas.html`, con dibujos en `instruments-surprises.js`.
  - Son instrumentos que no salen en la teoría, para comprobar que el alumnado aplica el criterio y no recuerda una lista.
- **Diseño ligado al criterio:**
  - **Dulzaina:** se mueven sus dos cañas y vibra el aire del tubo, como en el oboe.
  - **Zanfona:**
    - la manivela gira y la rueda frota las cuerdas sin parar, «un arco que nunca se acaba»;
    - el motor gana un movimiento de giro continuo que se frena poco a poco al parar.
  - **Sitar:** se pulsan sus cuerdas, como en la guitarra, aunque la forma sea muy distinta.
  - **Salterio:** un macillo golpea un par de cuerdas, como dentro del piano.
  - **Kalimba:**
    - el pulgar pulsa una lámina de metal y vibra la lámina; no tiene cuerdas, así que es un idiófono;
    - en la revisión se dan la vuelta a las láminas: cuelgan del puente hacia el pulgar, como en una kalimba real.
  - **Djembé:** la mano golpea la membrana; las cuerdas la mantienen tensa.
  - **Theremin:**
    - las manos se mueven cerca de las antenas sin tocarlas, la señal va por el cable y vibra el altavoz;
    - en la revisión se añaden los brazos, porque sin ellos las manos no se reconocían.
- **Novedad en la tarjeta:** el recuadro de estas tarjetas se titula «Did you know?» y da el dato cultural: Aragón para la dulzaina, la Europa medieval para la zanfona, India para el sitar, África para la kalimba y el djembé.
- **Verificación:** revisados los siete en ancho de móvil, sin errores de consola.
## Paso 9 · Montaje de la web app (11/12/2026)

- **Estructura** (`index.html` + `app.js` + `app.css`): una sola página que se abre desde un enlace de Classroom, en móvil, tablet u ordenador. Tiene cuatro vistas:
  - **Inicio:** las dos preguntas del criterio (*What vibrates?* da la familia; *How do we make it vibrate?* da la subfamilia) y la entrada a cada parte.
  - **Theory:**
    - los 17 diagramas, ordenados por familia y subfamilia, con una frase de introducción en cada nivel;
    - la cuerda percutida no tiene ejemplo en la teoría y remite al laboratorio, donde está el piano;
    - se puede consultar en cualquier momento.
  - **Lab:**
    - las 13 trampas y sorpresas, en orden aleatorio, en unos 20 minutos;
    - en cada instrumento el alumno pulsa play y responde dos pasos: primero la familia (qué vibra) y después la subfamilia (cómo vibra);
    - cada respuesta tiene feedback inmediato que explica el porqué; si falla, ve el aviso de la trampa;
    - el paso 2 siempre se hace con la familia correcta, para practicarlo aunque se haya fallado el paso 1;
    - los electrófonos no tienen paso 2;
    - al final aparecen los resultados por paso y la lista de aciertos y fallos, con opciones para volver a intentarlo o ir a la teoría.
  - **Glossary:** 23 términos inglés–castellano.
- **Apoyo en castellano:** un botón ES en la barra superior muestra en todas las vistas una línea en castellano bajo cada texto, y recuerda la elección. Cada tarjeta mantiene además su propio botón ES.
- **Errores encontrados al probar y corregidos:**
  1. En el laboratorio, el rótulo «In this case, the strings vibrate» y las etiquetas («double reed»…) daban la respuesta. Ahora se ocultan hasta que el alumno responde.
  2. El color de la familia (borde, botón y parte que vibra) también delataba la respuesta. En el laboratorio se usa un color neutro hasta responder y después aparece el color de la familia.
  3. En el móvil el feedback quedaba fuera de la pantalla. Ahora se desplaza a la vista.
- **Verificación:**
  - Recorrido completo del laboratorio (13 instrumentos hasta los resultados), la teoría con el castellano activado y el glosario, en móvil (400 px) y escritorio (1280 px), sin errores de consola.
- **Pendiente:**
  - sustituir los textos provisionales de la teoría y el glosario por los de NotebookLM con el libro de texto;
  - añadir sonidos reales con su licencia;
  - publicar la app para enlazarla desde Classroom.
## Paso 10 · Prompt de NotebookLM, versión 2 (11/12/2026)

- **Petición del profesor:** «Necesito el prompt de notebooklm y un prompt alternativo que incluya busqueda de fuentes sin mi libro».
- **Cambios respecto a la versión 1:**
  - **Textos de la app ya montada:** el prompt pide justo los textos que usa la app (inicio, familias y subfamilias, tarjetas de teoría, laboratorio, glosario y guion), con etiquetas fijas (WHAT, HOW, CLASS, ERROR, FEEDBACK, FACT) para pasarlos sin reescribir.
  - **Instrumentos actualizados:** el bombo es el de batería con pedal y aparecen las seis trampas y las siete sorpresas.
  - **Dato cultural:** las sorpresas tienen un campo FACT para el recuadro «Did you know?».
- **Versión 1A:** usa el libro de texto como única fuente y mantiene la clasificación del libro. Lo que no esté en el libro se marca como [NO EN FUENTES].
- **Versión 1B, sin libro:**
  - Tiene dos pasos, porque el chat de NotebookLM no busca en internet: primero una consulta para *Descubrir fuentes* / *Deep Research* y después el prompt en el chat.
  - Pide adaptar la clasificación de Hornbostel-Sachs, que es la que usan muchas fuentes, a la clasificación escolar de clase. Las diferencias se marcan como [CLASIFICACIÓN DISTINTA EN LA FUENTE] y las contradicciones como [FUENTES EN DESACUERDO].
  - Incluye un paso de revisión humana: descartar tiendas, blogs y foros antes de generar los textos.
- **Corrección del profesor:** «Haz más corto el prompt del chat del cuaderno sin libro».
  - El prompt 1B (paso 2) baja de unas 650 a 266 palabras.
  - **Se mantiene:** rol, criterio en dos pasos, aviso de clasificación distinta, las seis tareas con sus etiquetas, formato con línea ES, citas y marcas [NO EN FUENTES] / [FUENTES EN DESACUERDO].
  - **Se quita:** la explicación del problema del examen y los ejemplos repetidos; NotebookLM no los necesita para redactar.
## Paso 11 · Textos de NotebookLM en la app (12/12/2026)

- **Herramienta:** NotebookLM, con el prompt 1B en su versión corta y fuentes buscadas en internet; el libro de texto no se usó. El profesor pegó el resultado completo.
- **Qué se ha pasado a la app:**
  - Inicio: las dos preguntas.
  - Las frases de familias y subfamilias.
  - WHAT y HOW de los 30 instrumentos.
  - En las trampas, el FEEDBACK pasa al aviso «Watch out!».
  - En las sorpresas, el FACT pasa al recuadro «Did you know?». El FEEDBACK se muestra como explicación cuando el alumno falla, con un campo nuevo, `why`.
  - El glosario, de 23 a 25 términos.
- **Guion del vídeo:** guardado en `CP2 - Guion del vídeo.md`.
- **Revisión crítica del resultado (decisiones de Claude, pendientes de validar por el profesor):**
  1. **Guitarra eléctrica:** NotebookLM la clasificó como electrófono, apoyándose en Hornbostel-Sachs. Se mantiene la clasificación del profesor, cuerda pulsada amplificada, y se reescribe el feedback para que sea coherente. También se corrige en el guion.
  2. **Huecos:** el violonchelo traía [NO EN FUENTES] en HOW y se completa igual que el violín. El piano eléctrico traía [FUENTES EN DESACUERDO] y se mantiene «vibra el altavoz», coherente con el diagrama.
  3. **Electrófonos:** «Electronic circuits … vibrate» pasa a «The loudspeaker vibrates», porque los circuitos no vibran. Así desaparece además la palabra «membrane», que podía confundir con los membranófonos.
  4. **Bombo:** «Beaters strike one or two membranes» pasa a «A pedal beater strikes the membrane», para que coincida con el diagrama del bombo de batería.
  5. **Terminología de clase:** «lengüeta» pasa a «caña simple / caña doble» y «dulcémele martillado» pasa a «salterio».
  6. **Nivel A2:** se simplifica el vocabulario difícil: «eerie» pasa a «mysterious», «lamellae» se elimina y «Hindustani» se sustituye por «North India».
  7. **Aragón:** las fuentes no mencionan Aragón en la dulzaina ni en la zanfona. Se mantiene «traditional in Aragón» en la dulzaina, porque es una decisión de diseño del profesor (paso 0), pendiente de su confirmación. En la zanfona se quita y queda solo el dato de las fuentes.
  - **Confirmación del profesor (12/12/2026):** «la dulzaina si es tipica de aragon pero la zanfona no». Se mantiene Aragón en la dulzaina y la zanfona queda sin esa mención. Se corrige también la descripción del diseño en los prompts de partida.
  8. **Marcas de clasificación:** se eliminan las marcas [CLASIFICACIÓN DISTINTA EN LA FUENTE] y los códigos Hornbostel-Sachs (421.2, etc.), porque son para la revisión del profesor y no para el alumnado.
- **Verificación:**
  - Recorrido completo del laboratorio, fallando a propósito, con la explicación y el aviso correctos en los 13 instrumentos.
  - Teoría con los 17 diagramas.
  - Glosario con 25 términos.
  - Sin errores de consola.
- **Copia de seguridad** de la versión anterior en `_backup-pre-nlm/`.
## Paso 12 · Sonidos reales (12/12/2026)

- **Petición del profesor:** «Pasa a los sonidos reales. Busca en Wikimedia Commons o en Freesound para obtener audios reales y de uso libre».
- **Fuente:** Wikimedia Commons. Se descartó Freesound porque pide cuenta para descargar y su API necesita una clave. Claude buscó con la API de Commons varias grabaciones por instrumento y eligió una para cada uno de los 30.
- **Criterios de elección:**
  - el instrumento suena solo, sin acompañamiento;
  - la grabación es corta o empieza enseguida;
  - la licencia es libre (dominio público, CC0, CC BY o CC BY-SA).
- **Funcionamiento en la app** (`sounds.js` y `lab-engine.js`):
  - Al pulsar play suena la grabación real a la vez que la animación. Para unos 8 segundos y la animación se detiene sola.
  - Las grabaciones muy cortas (el golpe de cajón, la caja o el bombo) se repiten durante ese tiempo.
  - Solo suena un instrumento a la vez: al pulsar otro, el anterior se para.
  - Al cambiar de vista se corta el sonido.
  - Se usa la versión MP3 que genera Commons, que funciona también en iPhone. Los archivos se reproducen desde Commons, sin descargarlos, así que la app necesita conexión a internet.
- **Créditos:** apartado «Sound credits» en la vista del glosario, con título, autor, licencia y enlace a la página de cada archivo, como piden las licencias CC BY y CC BY-SA.
- **Verificación:**
  - Las 30 grabaciones cargan.
  - Al pulsar otro instrumento, el anterior se para.
  - La parada automática a los 8 s funciona.
  - El sonido se corta al cambiar de vista.
  - Los créditos están completos (30).
  - Sin errores de consola.
- **Limitación:** Claude no puede escuchar el audio. La calidad de cada grabación la tiene que comprobar el profesor. Las dudosas de antemano son el arpa, que suena con armónicos y no con cuerdas pulsadas normales, y el cajón, que es un solo golpe repetido.
- **Decisión del profesor:** «Sí, descárgalas». Así la app funciona sin conexión.
  - **Procesado con ffmpeg** a partir del MP3 de Commons:
    - se quita el silencio inicial;
    - se recorta a 8 s como máximo;
    - se añade un fundido final de 0,6 s;
    - formato mono, 96 kbps.
  - **Resultado:** 30 archivos en `sounds/`, 2,6 MB en total. La primera tanda falló en 13 archivos por el límite de peticiones de Wikimedia; se repitió más despacio y se completó.
  - **Créditos:** se indica «Trimmed to 8 s», porque las licencias CC BY y CC BY-SA piden señalar las modificaciones.
  - **Caché:** se añade `?v=12` a los scripts para que el navegador no use versiones antiguas tras una actualización. Al probar se vio que el navegador seguía usando el motor anterior.
  - **Verificación:** los 30 archivos cargan desde la carpeta local y la app ya no pide nada a Wikimedia.
- **Revisión auditiva del profesor (12/12/2026):** «Clarinete - Busca otro que suene solo el clarinete / Trombone - Está sonando una tuba y no un trombón / Violín - Busca una pieza y no un par de notas / Harp - Busca una pieza / Xylophone - Eso es una marimba, busca un xilófono agudo».
  - **Sustituciones** (nueva búsqueda en Commons; las versiones anteriores se guardan en `_backup-pre-nlm/sounds-v1/`):

    | Instrumento | Grabación nueva | Autor y licencia |
    |---|---|---|
    | Clarinete | ejemplo de clarinete en si bemol, *Sinfonía n.º 8* de Beethoven, III | Richard Haynes, CC BY-SA 4.0 |
    | Trombón | solo de trombón de la *Sinfonía n.º 3* de Mahler | Dennis Smith, CC BY-SA 2.0 |
    | Violín | Bach, *Partita n.º 3*, Preludio | Musopen, dominio público |
    | Arpa | *Hotel Juárez*, Introducción (arpa sola) | Luisalvaz, CC BY 4.0 |
    | Xilófono | Saint-Saëns, *Danza macabra*, parte de xilófono | Kevin MacLeod, CC BY 3.0 |
  - **Hallazgo:** Commons tiene pocas grabaciones de trombón solo y de xilófono de concierto. El trombón suena acompañado por un conjunto de viento y órgano, y el xilófono de MacLeod probablemente está hecho con instrumentos virtuales. Quedan pendientes de la escucha del profesor.
  - Se añade `?v=13` a las rutas de los sonidos para que el navegador no reproduzca las versiones antiguas.
- **Segunda revisión auditiva del profesor (12/12/2026):**
  - Mensajes literales:
    - «Has puesto la guitarra en el violín y la guitarra no la has cambiado. El trombón no suena en la grabación porque coges una parte que aún no ha entrado. Lo mismo ocurre con el xilófono.»
    - «Busca otro sonido para la dulzaina.»
    - «El saxofón solo suena dos segundos porque coges la entrada del tema.»
    - «Busca otro sonido para el sitar.»
  - **Causa del error del violín:** la *Partita n.º 3* de Musopen era una versión para guitarra. La ficha de Commons lo indicaba («performer credited as guitarist») y Claude no lo comprobó.
  - **Nuevo método:**
    - Claude no puede escuchar el audio, así que genera un espectrograma de cada grabación completa con ffmpeg y lo examina como imagen.
    - En él se ve si el instrumento suena solo o acompañado (zumbido continuo, graves de acompañamiento), dónde entra y qué tramo de 8 s es continuo.
    - El recorte empieza en ese segundo y no al principio del archivo.
  - **Cambios:**

    | Instrumento | Nueva grabación | Tramo |
    |---|---|---|
    | Violín | Bach, *Sonata n.º 1* BWV 1001, Adagio (violín solo, CC0) | desde el inicio |
    | Trombón | *Jazz Trombone* (Serolillo, CC BY 2.5), trombón solo | desde 3,9 s |
    | Xilófono | Universidad de Iowa (Electronic Music Studios), glissando y escala cromática Do6–Si6 con mazas duras | silencios entre notas acortados |
    | Dulzaina | Fundación Joaquín Díaz, *Danza de procesión anterior (dulzaina sola)*, CC BY-SA 3.0 | desde 5,3 s |
    | Saxofón | la misma grabación | desde 27 s, en un tramo continuo |
    | Sitar | Ranjit Makkuni, *Raga Kaushi Kanra*, CC BY-SA 3.0 | inicio, sitar solo antes de entrar la tabla |

  - **Descartados tras analizarlos:**
    - Mahler, porque el órgano tapa el trombón.
    - La *Danza macabra* de MacLeod, porque es una mezcla de orquesta.
    - Un *Jana Gana Mana* para trombón con aspecto de sintetizado.
    - Un sitar con zumbido electrónico continuo.
  - **Xilófono:** en Commons no había ningún xilófono de concierto solo. Se usa la colección de la Universidad de Iowa, que es de uso libre sin restricciones según su web. El texto de créditos se adapta para mencionarla.
  - **Copias:** las versiones anteriores están en `_backup-pre-nlm/sounds-v2/`. Las rutas pasan a `?v=14`.
  - La guitarra no se ha cambiado, porque no se había pedido.
- **Petición del profesor:** «Busca otro sonido para la guitarra y dame el enlace».
  - Se usa la grabación que antes se había puesto por error en el violín: la *Partita n.º 3* de Bach, Preludio, en versión para guitarra (Musopen, dominio público).
  - Según el espectrograma, la guitarra suena sin pausas desde 2,7 s, y el recorte empieza ahí.
  - La versión anterior está en `_backup-pre-nlm/sounds-v2/`. Las rutas pasan a `?v=15`.
- **Petición del profesor:** «Busca otro sonido para el cajón».
  - **Lo que hay en Commons:**
    - dos golpes sueltos de cajón peruano, uno grave («parche») y otro agudo, de ZappaMidiPF con licencia CC BY-SA 4.0;
    - una base de bulerías en la que las palmas tapan el cajón.
  - **Decisión de Claude:** montar con ffmpeg un ritmo de 8 s con los dos golpes reales: tres compases de corcheas a 0,3 s con el patrón «grave · – · agudo · agudo suave · grave · grave · agudo · –». En los créditos se indica que el ritmo está montado a partir de dos golpes.
  - Sigue siendo el sonido real de un cajón, pero la interpretación es una construcción; queda pendiente de la escucha del profesor.
  - Rutas `?v=16`.
## Paso 13 · Publicación de la app (12/12/2026)

- **Decisión del profesor:** «Publica la web app. Asegúrate de que el enlace se abra sin iniciar sesión».
- **Servicio:** GitHub Pages, en un repositorio público de la cuenta del profesor. Se propuso Cloudflare Pages, pero habría obligado a instalar e iniciar sesión en Wrangler, mientras que GitHub ya tenía la sesión iniciada en el ordenador.
- **Carpeta limpia:** `Instruments Lab (web)/` contiene solo la app:
  - `index.html`, los scripts, el CSS y los 30 sonidos, en total 2,8 MB;
  - un README con los créditos generales.
  - Se dejan fuera las páginas de prototipo y las copias de seguridad.
  - Antes de publicar se comprobó que ningún archivo contiene datos personales.
- **Enlaces:**
  - App: https://ventudrums.github.io/instruments-lab/
  - Código: https://github.com/VentuDrums/instruments-lab
- **Verificación en la versión publicada:**
  - Los 30 sonidos cargan.
  - Están los 17 diagramas de la teoría.
  - Las fuentes tipográficas cargan.
  - Sin errores de consola.
- **Para futuros cambios:** se edita en `Instruments Lab/`, se copia a `Instruments Lab (web)/` y se hace *push*. Cada actualización tarda un minuto en publicarse.
- **Documentación pública:** a petición del profesor («Sí, súbelos») se suben los prompts de partida y esta bitácora a la carpeta `docs/` del repositorio, comprobando antes que no contienen datos personales ni rutas del ordenador.
  - https://github.com/VentuDrums/instruments-lab/blob/main/docs/prompts-de-partida.md
  - https://github.com/VentuDrums/instruments-lab/blob/main/docs/bitacora-del-proceso.md
  - Se abren sin iniciar sesión.
## Paso 14 · Vídeo «What vibrates?» (12/12/2026)

- **Decisión del profesor:** «Vamos a hacer el video. Recuerda utilizar Voice Studio con mi voz clonada». Arranca Voice Studio y pide hacerlo con HyperFrames.
  - También conecta Blender. Claude desaconseja usarlo como base, porque habría que modelar en 3D los 17 instrumentos con la entrega al día siguiente, y el vídeo es más coherente con la app si usa sus mismos diagramas. El profesor elige HyperFrames.
- **Narración (Voice Studio):**
  - Voz clonada del profesor («Mi voz 1»), en inglés, a velocidad 0,9 para alumnado A1-A2.
  - Cinco tramos, uno por bloque del guion, de 89 s en total.
  - **Cambio en el guion:** en la introducción, «how does it vibrate?» pasa a «how do we make it vibrate?», la misma pregunta que usa la app.
  - **Verificación:** las cinco narraciones se pasaron a texto en local con Whisper, que confirmó que dicen el guion completo. Ese texto da además el segundo exacto en que se nombra cada instrumento.
- **Montaje (HyperFrames, programado por Claude Code):**
  - **Mismos diagramas que la app:** se reutilizan sus dibujos y animadores. El vídeo es la teoría de la app en movimiento, no un material nuevo con otro estilo.
  - **Cambios técnicos:**
    - el vídeo se renderiza fotograma a fotograma, así que el movimiento depende solo del tiempo; se quitó el bucle de reproducción de la app y se rehízo el giro de la zanfona;
    - las vibraciones van al 60 % de velocidad, para que las cañas y las membranas no parpadeen a 30 fotogramas por segundo.
  - **Estructura:** introducción con las dos preguntas y las cuatro familias, y un capítulo por familia. Cierra con la pregunta «What vibrates here?».
  - **Principios de Mayer:**
    - *contigüidad temporal:* cada instrumento aparece y empieza a vibrar justo cuando la voz lo nombra;
    - *señalización:* solo se mueve, en el color de la familia, la parte que vibra;
    - *redundancia:* en pantalla solo hay rótulos breves (familia, subfamilia, nombre), no la narración completa; los subtítulos van en un archivo aparte (.vtt);
    - *coherencia:* sin música de fondo. Bajo la voz suena, a volumen bajo, la grabación real del primer instrumento de cada grupo.
  - **Detalle didáctico:** en la cuerda percutida, el salterio se apaga y aparece «Keys don't vibrate. Strings do.» mientras la voz recuerda que en el piano vibran las cuerdas, no las teclas.
- **Revisión de fotogramas:**
  - En la primera revisión, la tercera tarjeta de los grupos de tres (el sitar y el theremín) se salía por abajo, y el aviso del piano quedaba cortado. Se ajustó el tamaño de las tarjetas.
  - La comprobación de HyperFrames termina sin errores. Los avisos que quedan se aceptan: el contraste del ámbar de la familia cuerda, que es el de la app, y las etiquetas pequeñas dentro de los diagramas.
- **Resultado:** `Video What vibrates/what-vibrates.mp4`, de 1 min 39 s, en 1920 × 1080 a 30 fps, con los subtítulos en inglés en `what-vibrates.en.vtt`. Queda pendiente de que el profesor lo vea y lo escuche.
- **Decisión del profesor:** «Súbelo a GitHub y haz que la app tenga un apartado para este vídeo».
  - **Nueva sección «Video»** en la app, la primera de la barra de navegación y de la portada, con el texto «Start here». La idea es ver el vídeo primero, como preentrenamiento antes de la teoría y el laboratorio (principio de Mayer).
  - **Reproductor:** el del navegador, con los subtítulos en inglés desactivados de inicio, para no duplicar en pantalla lo que dice la voz. Se activan con el botón CC.
  - **Aviso de uso de IA:** bajo el vídeo se indica que la narración es la voz del profesor clonada con IA (Voice Studio), con su traducción en la línea en castellano.
  - **Comportamiento:** el vídeo se pausa al cambiar de sección. Debajo hay accesos a la teoría y al laboratorio.
  - **Comprobado en local y en la web publicada:** carga el vídeo de 1:39 con sus 32 subtítulos, en móvil y escritorio, sin errores de consola.
  - **Enlace directo:** https://ventudrums.github.io/instruments-lab/#/video
- **Instalación de impeccable** (pbakaus/impeccable, Apache-2.0): se revisa el contenido antes de instalar. No se ejecuta su lanzador, que descarga un binario, y se usa la lectura directa de sus guías.

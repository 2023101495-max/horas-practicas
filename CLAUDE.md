# Horas de prácticas

App para registrar horas de prácticas. Meta: 400 h.

## Horas por tipo de día
- Completo = 8 h
- Medio día = 4 h
- Falta o feriado = 0 h

La base de datos calcula `horas` sola: **nunca enviar ese campo**.

## Reglas
- No ejecutar SQL ni cambiar la base de datos sin aprobación del usuario.
- No mostrar ni subir a Git el contenido de `.env.local`.
- No pedir claves secret, service_role ni tokens personales.
- No dar permisos al rol `anon`: solo usuarios con sesión iniciada.
- No hacer commit ni push: eso lo hace el usuario.

## Forma de trabajo
- Explicar cada paso de forma sencilla.
- Mostrar el plan antes de escribir código.

## Diseño responsive
- Toda la app debe ser responsive: menú inferior por debajo de 768 px y menú lateral izquierdo desde 768 px.
- Menú del celular: barra blanca de lado a lado, pegada abajo y redondeada solo arriba. No flota ni deja ver contenido detrás. Solo el contenido hace scroll (alto 100dvh), respetando las zonas seguras.
- Inicio, en este orden: fecha, círculo de horas, faltan/asistidos/faltas, "¿Viniste hoy?" con "Agregar días" y semana. En laptop las horas también van primero.
- Sin desplazamiento horizontal ni contenido tapado por el menú.
- Comprobar en 360, 390, 768, 1024 y 1366 px.

## Semana y calendario
- La semana se muestra desde el domingo (Dom a Sáb) en Calendario, Perfil e Inicio. Es solo visual: en `dias_asistencia`, 1 = lunes y 7 = domingo.
- Un día se marca tocándolo: ventana junto al día que guarda al elegir, sin botón "Guardar" ni panel inferior.
- Cada tipo tiene color e ícono: check, medio círculo, X y estrella. Cambiar el tipo no borra la nota.
- La ventana no se sale de la pantalla ni queda tapada por el menú. No se marcan fechas futuras.
- La fecha de Inicio va grande, con hora de Perú, y cambia sola al cambiar el día.
- Si un pedido no coincide con `diseno-proyecto`, manda el pedido.

## Avisos de carga y datos
- Los datos se guardan en memoria (`src/lib/almacen.js`), se muestran al instante y se actualizan por detrás. Se borran al cerrar sesión.
- La carga se ve solo si demora más de 300 ms; sin esperas falsas. Tras 8 s o un fallo: "No pudimos cargar tu información" y "Reintentar".
- Al guardar: "Guardando…", sin doble toque, y luego "Guardado". Si falla, se vuelve al estado anterior.
- Animaciones solo con CSS, respetando "reducir movimiento" y anunciando la carga a lectores de pantalla.

## Referencias
- Diseño: `diseno-proyecto/`
- Cliente de Supabase: `src/lib/supabaseClient.js`
- Las tablas ya existen en Supabase. Su esquema está en `supabase/001_esquema.sql` (solo lectura, no ejecutar).

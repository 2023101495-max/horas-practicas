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
- Sin desplazamiento horizontal ni contenido tapado por el menú.
- Comprobar en 360, 390, 768, 1024 y 1366 px.

## Referencias
- Diseño: `diseno-proyecto/`
- Cliente de Supabase: `src/lib/supabaseClient.js`
- Las tablas ya existen en Supabase. Su esquema está en `supabase/001_esquema.sql` (solo lectura, no ejecutar).

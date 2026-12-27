-- App de horas de prácticas: tablas, permisos y seguridad.
-- Ejecutar una sola vez en Supabase > SQL Editor.

-- 1. TABLAS -----------------------------------------------------------

create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null default '',
  empresa text not null default '',
  meta_horas integer not null default 400 check (meta_horas > 0),
  fecha_inicio date,
  -- 1 = lunes ... 7 = domingo
  dias_asistencia smallint[] not null default '{1,2,3,4,5}',
  creado_en timestamptz not null default now()
);

create table public.asistencias (
  id bigint generated always as identity primary key,
  usuario_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  fecha date not null,
  tipo text not null check (tipo in ('completo', 'medio', 'falta', 'feriado')),
  -- Las horas se calculan solas a partir del tipo de día
  horas integer generated always as (
    case tipo when 'completo' then 8 when 'medio' then 4 else 0 end
  ) stored,
  nota text not null default '',
  creado_en timestamptz not null default now(),
  -- Un solo registro por usuario y día
  unique (usuario_id, fecha)
);

create table public.feriados (
  fecha date primary key,
  nombre text not null
);

insert into public.feriados (fecha, nombre) values
  ('2026-12-08', 'Inmaculada Concepción'),
  ('2026-12-09', 'Batalla de Ayacucho'),
  ('2026-12-25', 'Navidad'),
  ('2027-01-01', 'Año Nuevo');

-- 2. PERFIL AUTOMÁTICO AL REGISTRARSE ---------------------------------

create function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nombre', ''));
  return new;
end;
$$;

revoke execute on function public.crear_perfil() from public;

create trigger al_registrarse
  after insert on auth.users
  for each row execute function public.crear_perfil();

-- 3. ACCESO DESDE LA APP (solo usuarios con sesión iniciada) -----------

grant select, update on public.perfiles to authenticated;
grant select, insert, update, delete on public.asistencias to authenticated;
grant select on public.feriados to authenticated;

-- 4. SEGURIDAD: cada usuario ve y edita solo lo suyo (RLS) -------------

alter table public.perfiles enable row level security;
alter table public.asistencias enable row level security;
alter table public.feriados enable row level security;

create policy "ver mi perfil" on public.perfiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy "editar mi perfil" on public.perfiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "ver mis asistencias" on public.asistencias
  for select to authenticated
  using ((select auth.uid()) = usuario_id);

create policy "crear mis asistencias" on public.asistencias
  for insert to authenticated
  with check ((select auth.uid()) = usuario_id);

create policy "editar mis asistencias" on public.asistencias
  for update to authenticated
  using ((select auth.uid()) = usuario_id)
  with check ((select auth.uid()) = usuario_id);

create policy "borrar mis asistencias" on public.asistencias
  for delete to authenticated
  using ((select auth.uid()) = usuario_id);

create policy "ver feriados" on public.feriados
  for select to authenticated
  using (true);

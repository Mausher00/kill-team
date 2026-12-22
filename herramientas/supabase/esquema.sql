-- ============================================================
--  Kill Team Companion · esquema de Supabase
--  Pégalo entero en  SQL Editor → New query → Run.
--  Se puede ejecutar más de una vez sin romper nada.
--
--  Qué crea:
--   · perfiles      nombre público de cada cuenta (para buscar jugadores)
--   · bandas        copia en la nube de las bandas guardadas de cada usuario
--   · partidas      copia en la nube del historial de cada usuario
--   · grupos        comunidades; se entra con un código
--   · miembros      quién está en cada grupo
--   · publicaciones lo que se comparte en un grupo: resultados, bandas, comandos, imágenes, mensajes
--   · invitaciones  invitación a jugar de un usuario a otro, con fecha y enlace
--   · almacenamiento «imagenes» para las fotos subidas
--  Todas las tablas tienen seguridad por filas: cada uno solo ve lo suyo y lo de sus grupos.
-- ============================================================

create table if not exists public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 2 and 24),
  creado timestamptz not null default now()
);
create unique index if not exists perfiles_nombre_uq on public.perfiles (lower(nombre));

create table if not exists public.bandas (
  id text not null,
  usuario uuid not null references auth.users (id) on delete cascade,
  nombre text not null,
  comando text not null,
  datos jsonb not null,
  borrada boolean not null default false,
  actualizado timestamptz not null default now(),
  primary key (usuario, id)
);

create table if not exists public.partidas (
  id text not null,
  usuario uuid not null references auth.users (id) on delete cascade,
  fecha timestamptz not null,
  datos jsonb not null,
  primary key (usuario, id)
);

create table if not exists public.grupos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 2 and 40),
  codigo text not null unique check (codigo ~ '^[A-Z0-9]{6}$'),
  creador uuid not null references auth.users (id) on delete cascade,
  creado timestamptz not null default now()
);

create table if not exists public.miembros (
  grupo uuid not null references public.grupos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  rol text not null default 'miembro' check (rol in ('admin', 'miembro')),
  desde timestamptz not null default now(),
  primary key (grupo, usuario)
);

create table if not exists public.publicaciones (
  id uuid primary key default gen_random_uuid(),
  grupo uuid not null references public.grupos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  tipo text not null check (tipo in ('resultado', 'banda', 'comando', 'imagen', 'mensaje')),
  texto text check (char_length(texto) <= 600),
  datos jsonb,
  imagen text,
  creado timestamptz not null default now()
);
create index if not exists publicaciones_grupo_idx on public.publicaciones (grupo, creado desc);

create table if not exists public.invitaciones (
  id uuid primary key default gen_random_uuid(),
  de uuid not null references auth.users (id) on delete cascade,
  para uuid not null references auth.users (id) on delete cascade,
  mensaje text check (char_length(mensaje) <= 300),
  cuando timestamptz,
  enlace text check (char_length(enlace) <= 500),
  estado text not null default 'pendiente' check (estado in ('pendiente', 'aceptada', 'rechazada')),
  creado timestamptz not null default now()
);
create index if not exists invitaciones_para_idx on public.invitaciones (para, creado desc);

-- ¿El usuario actual pertenece al grupo? (security definer: evita recursión en las políticas)
create or replace function public.es_miembro(g uuid) returns boolean
  language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.miembros m where m.grupo = g and m.usuario = auth.uid()) $$;

-- ¿Comparte algún grupo con ese usuario?
create or replace function public.comparte_grupo(u uuid) returns boolean
  language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.miembros a join public.miembros b on a.grupo = b.grupo where a.usuario = auth.uid() and b.usuario = u) $$;

-- Entrar en un grupo con su código (los grupos no se pueden listar sin ser miembro)
create or replace function public.unirse_grupo(c text) returns uuid
  language plpgsql security definer set search_path = public as
$$
declare g uuid;
begin
  if auth.uid() is null then raise exception 'Hay que iniciar sesión'; end if;
  select id into g from public.grupos where codigo = upper(trim(c));
  if g is null then raise exception 'No existe ninguna comunidad con ese código'; end if;
  insert into public.miembros (grupo, usuario) values (g, auth.uid()) on conflict do nothing;
  return g;
end $$;

-- Crear un grupo y quedar como administrador
create or replace function public.crear_grupo(n text) returns public.grupos
  language plpgsql security definer set search_path = public as
$$
declare r public.grupos; c text; k int := 0;
begin
  if auth.uid() is null then raise exception 'Hay que iniciar sesión'; end if;
  loop
    c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    begin
      insert into public.grupos (nombre, codigo, creador) values (trim(n), c, auth.uid()) returning * into r;
      exit;
    exception when unique_violation then k := k + 1; if k > 8 then raise; end if;
    end;
  end loop;
  insert into public.miembros (grupo, usuario, rol) values (r.id, auth.uid(), 'admin');
  return r;
end $$;

alter table public.perfiles      enable row level security;
alter table public.bandas        enable row level security;
alter table public.partidas      enable row level security;
alter table public.grupos        enable row level security;
alter table public.miembros      enable row level security;
alter table public.publicaciones enable row level security;
alter table public.invitaciones  enable row level security;

-- perfiles: cualquier usuario con sesión puede buscar nombres; cada uno edita el suyo
drop policy if exists perfiles_ver on public.perfiles;
create policy perfiles_ver on public.perfiles for select to authenticated using (true);
drop policy if exists perfiles_crear on public.perfiles;
create policy perfiles_crear on public.perfiles for insert to authenticated with check (id = auth.uid());
drop policy if exists perfiles_editar on public.perfiles;
create policy perfiles_editar on public.perfiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- bandas y partidas: privadas de cada usuario
drop policy if exists bandas_propias on public.bandas;
create policy bandas_propias on public.bandas for all to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid());
drop policy if exists partidas_propias on public.partidas;
create policy partidas_propias on public.partidas for all to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid());

-- grupos: los ven sus miembros; los edita o borra quien los creó
drop policy if exists grupos_ver on public.grupos;
create policy grupos_ver on public.grupos for select to authenticated using (public.es_miembro(id));
drop policy if exists grupos_editar on public.grupos;
create policy grupos_editar on public.grupos for update to authenticated using (creador = auth.uid()) with check (creador = auth.uid());
drop policy if exists grupos_borrar on public.grupos;
create policy grupos_borrar on public.grupos for delete to authenticated using (creador = auth.uid());

-- miembros: se ven entre sí; cada uno puede salir; el creador del grupo puede expulsar
drop policy if exists miembros_ver on public.miembros;
create policy miembros_ver on public.miembros for select to authenticated using (public.es_miembro(grupo));
drop policy if exists miembros_salir on public.miembros;
create policy miembros_salir on public.miembros for delete to authenticated
  using (usuario = auth.uid() or exists (select 1 from public.grupos g where g.id = grupo and g.creador = auth.uid()));

-- publicaciones: las ven y crean los miembros; cada uno borra las suyas (y el creador del grupo, cualquiera)
drop policy if exists publicaciones_ver on public.publicaciones;
create policy publicaciones_ver on public.publicaciones for select to authenticated using (public.es_miembro(grupo));
drop policy if exists publicaciones_crear on public.publicaciones;
create policy publicaciones_crear on public.publicaciones for insert to authenticated with check (usuario = auth.uid() and public.es_miembro(grupo));
drop policy if exists publicaciones_borrar on public.publicaciones;
create policy publicaciones_borrar on public.publicaciones for delete to authenticated
  using (usuario = auth.uid() or exists (select 1 from public.grupos g where g.id = grupo and g.creador = auth.uid()));

-- invitaciones: las ve quien la envía y quien la recibe; responde solo quien la recibe
drop policy if exists invitaciones_ver on public.invitaciones;
create policy invitaciones_ver on public.invitaciones for select to authenticated using (de = auth.uid() or para = auth.uid());
drop policy if exists invitaciones_crear on public.invitaciones;
create policy invitaciones_crear on public.invitaciones for insert to authenticated with check (de = auth.uid() and para <> auth.uid());
drop policy if exists invitaciones_responder on public.invitaciones;
create policy invitaciones_responder on public.invitaciones for update to authenticated using (para = auth.uid()) with check (para = auth.uid());
drop policy if exists invitaciones_borrar on public.invitaciones;
create policy invitaciones_borrar on public.invitaciones for delete to authenticated using (de = auth.uid() or para = auth.uid());

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.perfiles, public.bandas, public.partidas, public.grupos, public.miembros, public.publicaciones, public.invitaciones to authenticated;
grant execute on function public.es_miembro(uuid), public.comparte_grupo(uuid), public.unirse_grupo(text), public.crear_grupo(text) to authenticated;

-- ============================================================
--  Cuentas (v2): registro con nombre de usuario, correo y contraseña
-- ============================================================

-- ¿Está libre este nombre de usuario? (se puede consultar antes de registrarse)
create or replace function public.nombre_libre(n text) returns boolean
  language sql stable security definer set search_path = public as
$$ select not exists (select 1 from public.perfiles where lower(nombre) = lower(trim(n))) $$;

-- Al registrarse se crea su perfil con el nombre elegido. Si el nombre ya está cogido, el registro falla.
create or replace function public.nuevo_usuario() returns trigger
  language plpgsql security definer set search_path = public as
$$
declare n text := trim(coalesce(new.raw_user_meta_data ->> 'nombre', ''));
begin
  if char_length(n) between 2 and 24 then
    insert into public.perfiles (id, nombre) values (new.id, n);
  end if;
  return new;
end $$;
drop trigger if exists al_registrarse on auth.users;
create trigger al_registrarse after insert on auth.users for each row execute function public.nuevo_usuario();

-- Borrar la propia cuenta y todos sus datos (bandas, partidas, grupos creados, publicaciones…)
-- Las imágenes subidas las borra antes la app con la API de almacenamiento.
create or replace function public.borrar_cuenta() returns void
  language plpgsql security definer set search_path = public, auth as
$$
begin
  if auth.uid() is null then raise exception 'Hay que iniciar sesión'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.nuevo_usuario() from public, anon, authenticated;
revoke execute on function public.borrar_cuenta() from public, anon;
grant execute on function public.nombre_libre(text) to anon, authenticated;
grant execute on function public.borrar_cuenta() to authenticated;

-- ============================================================
--  Roles y foto de perfil (v3)
--  · perfiles.rol: 'jugador' (todos) o 'admin' (ve y administra las cuentas)
--  · perfiles.avatar: ruta de la foto en el almacenamiento «imagenes» (opcional)
--  Para nombrar el primer administrador, ver LEEME.md (no se guarda aquí ningún correo).
-- ============================================================
alter table public.perfiles add column if not exists rol text not null default 'jugador';
alter table public.perfiles add column if not exists avatar text;
alter table public.perfiles drop constraint if exists perfiles_rol_ck;
alter table public.perfiles add constraint perfiles_rol_ck check (rol in ('jugador', 'admin'));
alter table public.perfiles drop constraint if exists perfiles_avatar_ck;
alter table public.perfiles add constraint perfiles_avatar_ck check (avatar is null or char_length(avatar) <= 200);

create or replace function public.es_admin() returns boolean
  language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.perfiles where id = auth.uid() and rol = 'admin') $$;

-- Nadie puede darse a sí mismo el rol de administrador desde la app
create or replace function public.proteger_rol() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is not null and new.rol is distinct from coalesce(old.rol, 'jugador') and not public.es_admin() then
    raise exception 'Solo un administrador puede cambiar roles';
  end if;
  return new;
end $$;
drop trigger if exists perfiles_rol on public.perfiles;
create trigger perfiles_rol before insert or update on public.perfiles for each row execute function public.proteger_rol();

-- Lista de cuentas para el administrador (incluye el correo, que nadie más ve)
create or replace function public.admin_cuentas()
  returns table (id uuid, nombre text, email text, rol text, avatar text, creado timestamptz, ultimo_acceso timestamptz,
                 confirmado boolean, bandas bigint, partidas bigint, grupos bigint)
  language plpgsql stable security definer set search_path = public, auth as
$$
begin
  if not public.es_admin() then raise exception 'Solo para administradores'; end if;
  return query
    select u.id, p.nombre, u.email::text, coalesce(p.rol, 'jugador'), p.avatar, u.created_at, u.last_sign_in_at,
           u.email_confirmed_at is not null,
           (select count(*) from public.bandas b where b.usuario = u.id and not b.borrada),
           (select count(*) from public.partidas x where x.usuario = u.id),
           (select count(*) from public.miembros m where m.usuario = u.id)
    from auth.users u left join public.perfiles p on p.id = u.id
    order by u.created_at desc;
end $$;

create or replace function public.admin_editar(u uuid, n text, r text) returns void
  language plpgsql security definer set search_path = public as
$$
begin
  if not public.es_admin() then raise exception 'Solo para administradores'; end if;
  if r not in ('jugador', 'admin') then raise exception 'Rol no válido'; end if;
  if r = 'jugador' and u = auth.uid() and (select count(*) from public.perfiles where rol = 'admin') <= 1 then
    raise exception 'Tiene que quedar al menos un administrador';
  end if;
  insert into public.perfiles (id, nombre, rol) values (u, trim(n), r)
    on conflict (id) do update set nombre = trim(n), rol = r;
end $$;

create or replace function public.admin_quitar_foto(u uuid) returns void
  language plpgsql security definer set search_path = public as
$$
begin
  if not public.es_admin() then raise exception 'Solo para administradores'; end if;
  update public.perfiles set avatar = null where id = u;
end $$;

create or replace function public.admin_borrar(u uuid) returns void
  language plpgsql security definer set search_path = public, auth as
$$
begin
  if not public.es_admin() then raise exception 'Solo para administradores'; end if;
  if u = auth.uid() then raise exception 'Para borrar tu propia cuenta usa Ajustes de la cuenta'; end if;
  delete from auth.users where id = u;
end $$;

create or replace function public.admin_grupos()
  returns table (id uuid, nombre text, codigo text, creador text, miembros bigint, publicaciones bigint, creado timestamptz)
  language plpgsql stable security definer set search_path = public as
$$
begin
  if not public.es_admin() then raise exception 'Solo para administradores'; end if;
  return query
    select g.id, g.nombre, g.codigo, p.nombre, (select count(*) from public.miembros m where m.grupo = g.id),
           (select count(*) from public.publicaciones x where x.grupo = g.id), g.creado
    from public.grupos g left join public.perfiles p on p.id = g.creador order by g.creado desc;
end $$;

-- el administrador puede borrar cualquier grupo
drop policy if exists grupos_borrar on public.grupos;
create policy grupos_borrar on public.grupos for delete to authenticated using (creador = auth.uid() or public.es_admin());

revoke execute on function public.admin_cuentas(), public.admin_editar(uuid, text, text), public.admin_quitar_foto(uuid),
  public.admin_borrar(uuid), public.admin_grupos(), public.proteger_rol() from public, anon;
grant execute on function public.es_admin(), public.admin_cuentas(), public.admin_editar(uuid, text, text),
  public.admin_quitar_foto(uuid), public.admin_borrar(uuid), public.admin_grupos() to authenticated;

-- ============================================================
--  Comunidad · fase 1 (v4)
--  · Roles dentro de cada comunidad: fundador (quien la creó), administrador y miembro
--  · Tablón: respuestas, anuncios fijados y límite de 250 caracteres para quien no administra
--  · Galería: fotos subidas directamente, sin pasar por el tablón (publicaciones.galeria = no sale en el tablón;
--    también lo llevan los resultados publicados desde la pestaña Partidas)
--  · Distinciones: títulos que dan los administradores (torneos y eventos ganados); suben el rango
-- ============================================================
alter table public.grupos add column if not exists descripcion text;
alter table public.grupos drop constraint if exists grupos_descripcion_ck;
alter table public.grupos add constraint grupos_descripcion_ck check (descripcion is null or char_length(descripcion) <= 300);

alter table public.publicaciones add column if not exists fijada boolean not null default false;
alter table public.publicaciones add column if not exists galeria boolean not null default false;
alter table public.publicaciones add column if not exists respuesta_a uuid references public.publicaciones (id) on delete cascade;
alter table public.publicaciones drop constraint if exists publicaciones_texto_check;
alter table public.publicaciones drop constraint if exists publicaciones_texto_ck;
alter table public.publicaciones add constraint publicaciones_texto_ck check (texto is null or char_length(texto) <= 1000);
create index if not exists publicaciones_resp_idx on public.publicaciones (respuesta_a);

create table if not exists public.distinciones (
  id uuid primary key default gen_random_uuid(),
  grupo uuid not null references public.grupos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  titulo text not null check (char_length(titulo) between 2 and 60),
  tipo text not null default 'torneo' check (tipo in ('torneo', 'liga', 'campana', 'evento', 'oficial', 'otro')),
  fecha date not null default current_date,
  otorgada_por uuid references auth.users (id) on delete set null,
  creado timestamptz not null default now()
);
create index if not exists distinciones_grupo_idx on public.distinciones (grupo, usuario);

-- ¿El usuario actual administra la comunidad? (fundador, administrador de la comunidad o administrador de la app)
create or replace function public.es_admin_grupo(g uuid) returns boolean
  language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.grupos x where x.id = g and x.creador = auth.uid())
       or exists (select 1 from public.miembros m where m.grupo = g and m.usuario = auth.uid() and m.rol = 'admin')
       or public.es_admin() $$;

-- Reglas del tablón que no caben en una política
create or replace function public.reglas_publicacion() returns trigger
  language plpgsql security definer set search_path = public as
$$
declare madre public.publicaciones;
begin
  if auth.uid() is null then return new; end if;                       -- editor SQL / mantenimiento
  if not public.es_admin_grupo(new.grupo) then
    if char_length(coalesce(new.texto, '')) > 250 then raise exception 'El mensaje no puede pasar de 250 caracteres'; end if;
    if new.fijada then raise exception 'Solo los administradores pueden fijar anuncios'; end if;
  end if;
  if new.respuesta_a is not null then
    select * into madre from public.publicaciones where id = new.respuesta_a;
    if madre.id is null or madre.grupo <> new.grupo then raise exception 'La publicación a la que respondes ya no existe'; end if;
    if madre.respuesta_a is not null then raise exception 'No se puede responder a una respuesta'; end if;
    new.fijada := false; new.galeria := false;
  end if;
  return new;
end $$;
drop trigger if exists publicaciones_reglas on public.publicaciones;
create trigger publicaciones_reglas before insert on public.publicaciones for each row execute function public.reglas_publicacion();

-- Fijar o soltar un anuncio
create or replace function public.fijar_publicacion(p uuid, f boolean) returns void
  language plpgsql security definer set search_path = public as
$$
declare g uuid;
begin
  select grupo into g from public.publicaciones where id = p and respuesta_a is null;
  if g is null then raise exception 'La publicación no existe'; end if;
  if not public.es_admin_grupo(g) then raise exception 'Solo los administradores pueden fijar anuncios'; end if;
  update public.publicaciones set fijada = f where id = p;
end $$;

-- Nombre y descripción de la comunidad
create or replace function public.editar_grupo(g uuid, n text, d text) returns void
  language plpgsql security definer set search_path = public as
$$
begin
  if not public.es_admin_grupo(g) then raise exception 'Solo los administradores pueden cambiar la comunidad'; end if;
  update public.grupos set nombre = trim(n), descripcion = nullif(trim(coalesce(d, '')), '') where id = g;
end $$;

-- Código nuevo (el anterior deja de valer)
create or replace function public.nuevo_codigo(g uuid) returns text
  language plpgsql security definer set search_path = public as
$$
declare c text; k int := 0;
begin
  if not public.es_admin_grupo(g) then raise exception 'Solo los administradores pueden cambiar el código'; end if;
  loop
    c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    begin update public.grupos set codigo = c where id = g; exit;
    exception when unique_violation then k := k + 1; if k > 8 then raise; end if; end;
  end loop;
  return c;
end $$;

-- Nombrar o quitar administradores: solo el fundador (o un administrador de la app)
create or replace function public.cambiar_rol(g uuid, u uuid, r text) returns void
  language plpgsql security definer set search_path = public as
$$
declare f uuid;
begin
  select creador into f from public.grupos where id = g;
  if f is null then raise exception 'La comunidad no existe'; end if;
  if auth.uid() <> f and not public.es_admin() then raise exception 'Solo el fundador puede nombrar administradores'; end if;
  if u = f then raise exception 'El fundador siempre administra la comunidad'; end if;
  if r not in ('admin', 'miembro') then raise exception 'Rol no válido'; end if;
  update public.miembros set rol = r where grupo = g and usuario = u;
  if not found then raise exception 'Ese jugador no está en la comunidad'; end if;
end $$;

-- Expulsar: los administradores a los miembros; solo el fundador a otros administradores
create or replace function public.expulsar(g uuid, u uuid) returns void
  language plpgsql security definer set search_path = public as
$$
declare f uuid; rol_u text;
begin
  select creador into f from public.grupos where id = g;
  if not public.es_admin_grupo(g) then raise exception 'Solo los administradores pueden expulsar'; end if;
  if u = f then raise exception 'No se puede expulsar al fundador'; end if;
  select rol into rol_u from public.miembros where grupo = g and usuario = u;
  if rol_u is null then raise exception 'Ese jugador no está en la comunidad'; end if;
  if rol_u = 'admin' and auth.uid() <> f and not public.es_admin() then raise exception 'Solo el fundador puede expulsar a un administrador'; end if;
  delete from public.miembros where grupo = g and usuario = u;
end $$;

alter table public.distinciones enable row level security;

-- el administrador de la app puede ver y moderar cualquier comunidad
drop policy if exists grupos_ver on public.grupos;
create policy grupos_ver on public.grupos for select to authenticated using (public.es_miembro(id) or public.es_admin());
drop policy if exists miembros_ver on public.miembros;
create policy miembros_ver on public.miembros for select to authenticated using (public.es_miembro(grupo) or public.es_admin());
drop policy if exists publicaciones_ver on public.publicaciones;
create policy publicaciones_ver on public.publicaciones for select to authenticated using (public.es_miembro(grupo) or public.es_admin());

-- salir: cada uno por su cuenta, salvo el fundador (que tendría que borrar la comunidad). Expulsar va por expulsar()
drop policy if exists miembros_salir on public.miembros;
create policy miembros_salir on public.miembros for delete to authenticated
  using (usuario = auth.uid() and not exists (select 1 from public.grupos g where g.id = grupo and g.creador = auth.uid()));

-- borrar publicaciones: las propias, o cualquiera si administras la comunidad
drop policy if exists publicaciones_borrar on public.publicaciones;
create policy publicaciones_borrar on public.publicaciones for delete to authenticated
  using (usuario = auth.uid() or public.es_admin_grupo(grupo));

-- nombre y descripción se cambian con editar_grupo(); nadie edita la tabla directamente
drop policy if exists grupos_editar on public.grupos;

drop policy if exists distinciones_ver on public.distinciones;
create policy distinciones_ver on public.distinciones for select to authenticated using (public.es_miembro(grupo) or public.es_admin());
drop policy if exists distinciones_dar on public.distinciones;
create policy distinciones_dar on public.distinciones for insert to authenticated
  with check (public.es_admin_grupo(grupo) and otorgada_por = auth.uid()
              and exists (select 1 from public.miembros m where m.grupo = distinciones.grupo and m.usuario = distinciones.usuario));
drop policy if exists distinciones_quitar on public.distinciones;
create policy distinciones_quitar on public.distinciones for delete to authenticated using (public.es_admin_grupo(grupo));

grant select, insert, delete on public.distinciones to authenticated;
revoke execute on function public.reglas_publicacion() from public, anon, authenticated;
revoke execute on function public.es_admin_grupo(uuid), public.fijar_publicacion(uuid, boolean), public.editar_grupo(uuid, text, text),
  public.nuevo_codigo(uuid), public.cambiar_rol(uuid, uuid, text), public.expulsar(uuid, uuid) from public, anon;
grant execute on function public.es_admin_grupo(uuid), public.fijar_publicacion(uuid, boolean), public.editar_grupo(uuid, text, text),
  public.nuevo_codigo(uuid), public.cambiar_rol(uuid, uuid, text), public.expulsar(uuid, uuid) to authenticated;

-- ============================================================
--  Comunidad · fase 2 (v5): eventos, asistencia y ligas/torneos
--  · eventos      partida, quedada, liga, torneo o campaña con fecha y lugar; los crean los administradores
--  · asistencias  voy / quizá / no puedo; en ligas y torneos «voy» es la inscripción
--  · encuentros   partidas de una liga o torneo (emparejamientos y resultados)
--  Al cerrar un evento con ganador se le concede una distinción automáticamente.
-- ============================================================
create table if not exists public.eventos (
  id uuid primary key default gen_random_uuid(),
  grupo uuid not null references public.grupos (id) on delete cascade,
  creador uuid references auth.users (id) on delete set null,
  tipo text not null check (tipo in ('partida', 'quedada', 'liga', 'torneo', 'campana')),
  titulo text not null check (char_length(titulo) between 2 and 80),
  descripcion text check (descripcion is null or char_length(descripcion) <= 1000),
  lugar text check (lugar is null or char_length(lugar) <= 120),
  inicio timestamptz not null,
  fin timestamptz,
  estado text not null default 'abierto' check (estado in ('abierto', 'cerrado')),
  ganador uuid references auth.users (id) on delete set null,
  creado timestamptz not null default now()
);
create index if not exists eventos_grupo_idx on public.eventos (grupo, inicio);

create table if not exists public.asistencias (
  evento uuid not null references public.eventos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  estado text not null check (estado in ('voy', 'quiza', 'no')),
  actualizado timestamptz not null default now(),
  primary key (evento, usuario)
);

create table if not exists public.encuentros (
  id uuid primary key default gen_random_uuid(),
  evento uuid not null references public.eventos (id) on delete cascade,
  ronda int check (ronda is null or ronda between 1 and 99),
  a uuid not null references auth.users (id) on delete cascade,
  b uuid not null references auth.users (id) on delete cascade,
  pa int check (pa is null or pa between 0 and 99),
  pb int check (pb is null or pb between 0 and 99),
  jugado timestamptz,
  registrado_por uuid references auth.users (id) on delete set null,
  creado timestamptz not null default now(),
  check (a <> b),
  check ((pa is null) = (pb is null))
);
create index if not exists encuentros_evento_idx on public.encuentros (evento);

alter table public.distinciones add column if not exists evento uuid references public.eventos (id) on delete cascade;

create or replace function public.grupo_de_evento(e uuid) returns uuid
  language sql stable security definer set search_path = public as
$$ select grupo from public.eventos where id = e $$;

-- Reglas de los encuentros que no caben en una política
create or replace function public.reglas_encuentro() returns trigger
  language plpgsql security definer set search_path = public as
$$
declare ev public.eventos; adm boolean;
begin
  if auth.uid() is null then return new; end if;
  select * into ev from public.eventos where id = new.evento;
  if ev.id is null then raise exception 'El evento no existe'; end if;
  if ev.tipo not in ('liga', 'torneo', 'campana') then raise exception 'Solo las ligas, torneos y campañas tienen partidas'; end if;
  adm := public.es_admin_grupo(ev.grupo);
  if ev.estado <> 'abierto' and not adm then raise exception 'El evento está cerrado'; end if;
  if tg_op = 'UPDATE' and not adm then
    if new.a <> old.a or new.b <> old.b or new.evento <> old.evento then raise exception 'No se pueden cambiar los jugadores de la partida'; end if;
  end if;
  if not adm and auth.uid() not in (new.a, new.b) then raise exception 'Solo los jugadores de la partida pueden apuntar su resultado'; end if;
  if (select count(*) from public.asistencias s where s.evento = new.evento and s.estado = 'voy' and s.usuario in (new.a, new.b)) < 2 then
    raise exception 'Los dos jugadores tienen que estar inscritos en el evento';
  end if;
  if new.pa is not null then new.jugado := coalesce(new.jugado, now()); new.registrado_por := auth.uid(); else new.jugado := null; end if;
  return new;
end $$;
drop trigger if exists encuentros_reglas on public.encuentros;
create trigger encuentros_reglas before insert or update on public.encuentros for each row execute function public.reglas_encuentro();

-- Cerrar un evento y, si hay ganador, concederle la distinción
create or replace function public.cerrar_evento(e uuid, g uuid, t text) returns void
  language plpgsql security definer set search_path = public as
$$
declare ev public.eventos;
begin
  select * into ev from public.eventos where id = e;
  if ev.id is null then raise exception 'El evento no existe'; end if;
  if not public.es_admin_grupo(ev.grupo) then raise exception 'Solo los administradores pueden cerrar eventos'; end if;
  if g is not null and not exists (select 1 from public.miembros m where m.grupo = ev.grupo and m.usuario = g) then raise exception 'El ganador tiene que ser miembro de la comunidad'; end if;
  update public.eventos set estado = 'cerrado', ganador = g where id = e;
  delete from public.distinciones where evento = e;
  if g is not null then
    insert into public.distinciones (grupo, usuario, titulo, tipo, fecha, otorgada_por, evento)
    values (ev.grupo, g, left(coalesce(nullif(trim(t), ''), 'Ganador: ' || ev.titulo), 60),
            case ev.tipo when 'liga' then 'liga' when 'torneo' then 'torneo' when 'campana' then 'campana' else 'evento' end,
            current_date, auth.uid(), e);
  end if;
end $$;

create or replace function public.reabrir_evento(e uuid) returns void
  language plpgsql security definer set search_path = public as
$$
declare g uuid;
begin
  select grupo into g from public.eventos where id = e;
  if g is null then raise exception 'El evento no existe'; end if;
  if not public.es_admin_grupo(g) then raise exception 'Solo los administradores pueden reabrir eventos'; end if;
  update public.eventos set estado = 'abierto', ganador = null where id = e;
  delete from public.distinciones where evento = e;
end $$;

alter table public.eventos     enable row level security;
alter table public.asistencias enable row level security;
alter table public.encuentros  enable row level security;

drop policy if exists eventos_ver on public.eventos;
create policy eventos_ver on public.eventos for select to authenticated using (public.es_miembro(grupo) or public.es_admin());
drop policy if exists eventos_crear on public.eventos;
create policy eventos_crear on public.eventos for insert to authenticated
  with check (public.es_admin_grupo(grupo) and creador = auth.uid() and estado = 'abierto' and ganador is null);
drop policy if exists eventos_editar on public.eventos;
create policy eventos_editar on public.eventos for update to authenticated using (public.es_admin_grupo(grupo)) with check (public.es_admin_grupo(grupo));
drop policy if exists eventos_borrar on public.eventos;
create policy eventos_borrar on public.eventos for delete to authenticated using (public.es_admin_grupo(grupo));

drop policy if exists asistencias_ver on public.asistencias;
create policy asistencias_ver on public.asistencias for select to authenticated using (public.es_miembro(public.grupo_de_evento(evento)) or public.es_admin());
drop policy if exists asistencias_poner on public.asistencias;
create policy asistencias_poner on public.asistencias for insert to authenticated
  with check (usuario = auth.uid() and public.es_miembro(public.grupo_de_evento(evento)));
drop policy if exists asistencias_cambiar on public.asistencias;
create policy asistencias_cambiar on public.asistencias for update to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid());
drop policy if exists asistencias_quitar on public.asistencias;
create policy asistencias_quitar on public.asistencias for delete to authenticated
  using (usuario = auth.uid() or public.es_admin_grupo(public.grupo_de_evento(evento)));

-- el resto de comprobaciones de los encuentros están en reglas_encuentro()
drop policy if exists encuentros_ver on public.encuentros;
create policy encuentros_ver on public.encuentros for select to authenticated using (public.es_miembro(public.grupo_de_evento(evento)) or public.es_admin());
drop policy if exists encuentros_crear on public.encuentros;
create policy encuentros_crear on public.encuentros for insert to authenticated with check (public.es_miembro(public.grupo_de_evento(evento)) or public.es_admin());
drop policy if exists encuentros_editar on public.encuentros;
create policy encuentros_editar on public.encuentros for update to authenticated
  using (public.es_miembro(public.grupo_de_evento(evento)) or public.es_admin()) with check (true);
drop policy if exists encuentros_borrar on public.encuentros;
create policy encuentros_borrar on public.encuentros for delete to authenticated using (public.es_admin_grupo(public.grupo_de_evento(evento)));

grant select, insert, update, delete on public.eventos, public.asistencias, public.encuentros to authenticated;
revoke execute on function public.reglas_encuentro() from public, anon, authenticated;
revoke execute on function public.grupo_de_evento(uuid), public.cerrar_evento(uuid, uuid, text), public.reabrir_evento(uuid) from public, anon;
grant execute on function public.grupo_de_evento(uuid), public.cerrar_evento(uuid, uuid, text), public.reabrir_evento(uuid) to authenticated;

-- ============================================================
--  Comunidad · fase 3 (v6): partidas en directo y campañas compartidas
--  · directos  marcador de la partida en curso de un miembro, solo si él lo activa. Un registro por jugador y comunidad
--  · campanas  copia de solo lectura de la hoja de campaña que un miembro comparte con su comunidad
-- ============================================================
create table if not exists public.directos (
  usuario uuid not null references auth.users (id) on delete cascade,
  grupo uuid not null references public.grupos (id) on delete cascade,
  datos jsonb not null check (pg_column_size(datos) < 20000),
  video text check (video is null or char_length(video) <= 300),
  actualizado timestamptz not null default now(),
  primary key (usuario, grupo)
);

create table if not exists public.campanas (
  usuario uuid not null references auth.users (id) on delete cascade,
  id text not null check (char_length(id) <= 40),
  grupo uuid not null references public.grupos (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 80),
  comando text not null check (char_length(comando) <= 60),
  datos jsonb not null check (pg_column_size(datos) < 200000),
  actualizado timestamptz not null default now(),
  primary key (usuario, id, grupo)
);
create index if not exists campanas_grupo_idx on public.campanas (grupo);

alter table public.directos enable row level security;
alter table public.campanas enable row level security;

drop policy if exists directos_ver on public.directos;
create policy directos_ver on public.directos for select to authenticated using (public.es_miembro(grupo) or public.es_admin());
drop policy if exists directos_publicar on public.directos;
create policy directos_publicar on public.directos for insert to authenticated with check (usuario = auth.uid() and public.es_miembro(grupo));
drop policy if exists directos_actualizar on public.directos;
create policy directos_actualizar on public.directos for update to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid() and public.es_miembro(grupo));
drop policy if exists directos_quitar on public.directos;
create policy directos_quitar on public.directos for delete to authenticated using (usuario = auth.uid() or public.es_admin_grupo(grupo));

drop policy if exists campanas_ver on public.campanas;
create policy campanas_ver on public.campanas for select to authenticated using (public.es_miembro(grupo) or public.es_admin());
drop policy if exists campanas_publicar on public.campanas;
create policy campanas_publicar on public.campanas for insert to authenticated with check (usuario = auth.uid() and public.es_miembro(grupo));
drop policy if exists campanas_actualizar on public.campanas;
create policy campanas_actualizar on public.campanas for update to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid() and public.es_miembro(grupo));
drop policy if exists campanas_quitar on public.campanas;
create policy campanas_quitar on public.campanas for delete to authenticated using (usuario = auth.uid() or public.es_admin_grupo(grupo));

grant select, insert, update, delete on public.directos, public.campanas to authenticated;

-- ============================================================
--  Comandos compartidos (v7)
--  Los comandos que añade un jugador (los que no vienen con la app) se publican para todos.
--  · Cualquiera puede leerlos, también sin cuenta.
--  · Solo se publican con cuenta y a través de publicar_comando(): vale siempre la última versión subida.
--  · Los puede borrar quien subió la última versión o un administrador de la app.
-- ============================================================
create table if not exists public.comandos (
  id text primary key check (id ~ '^[a-z0-9-]{1,48}$'),
  nombre text not null check (char_length(nombre) between 1 and 80),
  datos jsonb not null check (pg_column_size(datos) < 900000),
  autor uuid references auth.users (id) on delete set null,
  autor_nombre text,
  version int not null default 1,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);

alter table public.comandos enable row level security;

drop policy if exists comandos_ver on public.comandos;
create policy comandos_ver on public.comandos for select to anon, authenticated using (true);
drop policy if exists comandos_borrar on public.comandos;
create policy comandos_borrar on public.comandos for delete to authenticated using (autor = auth.uid() or public.es_admin());

create or replace function public.publicar_comando(i text, n text, d jsonb) returns timestamptz
  language plpgsql security definer set search_path = public as
$$
declare t timestamptz := date_trunc('milliseconds', clock_timestamp()); nom text;
begin
  if auth.uid() is null then raise exception 'Inicia sesión para compartir un comando'; end if;
  if d is null or coalesce(jsonb_typeof(d -> 'comando'), '') <> 'object' then raise exception 'El comando no es válido'; end if;
  select p.nombre into nom from public.perfiles p where p.id = auth.uid();
  insert into public.comandos (id, nombre, datos, autor, autor_nombre, actualizado)
    values (i, n, d, auth.uid(), nom, t)
  on conflict (id) do update
    set nombre = excluded.nombre, datos = excluded.datos, autor = excluded.autor, autor_nombre = excluded.autor_nombre,
        version = public.comandos.version + 1, actualizado = t;
  return t;
end $$;

revoke all on public.comandos from anon, authenticated;
grant select on public.comandos to anon, authenticated;
grant delete on public.comandos to authenticated;
revoke execute on function public.publicar_comando(text, text, jsonb) from public, anon;
grant execute on function public.publicar_comando(text, text, jsonb) to authenticated;

-- ============================================================
--  Comunidad · fase 4 (v8): taller de pintura, avisos, invitación con enlace y traspaso
--  · trabajos             ficha de un trabajo de pintura (sustituye a las fotos sueltas de la galería)
--  · trabajo_fotos        hasta 10 fotos por ficha; la primera es la portada. «mini» es la miniatura de la rejilla
--  · trabajo_enlaces      productos, vídeos y guías enlazados (solo https)
--  · trabajo_marcas       «me gusta» (lo ven todos) y «guardado» (solo lo ve quien lo guarda)
--  · trabajo_comentarios  comentarios de una ficha, con el mismo límite de texto que el tablón
--  · avisos               lo que ha pasado y te interesa: los crean solos los disparadores de abajo
--  La ficha se guarda entera con guardar_trabajo(): o se guarda todo o no se guarda nada.
-- ============================================================
alter table public.publicaciones add column if not exists mini text;

create table if not exists public.trabajos (
  id uuid primary key default gen_random_uuid(),
  grupo uuid not null references public.grupos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  titulo text not null check (char_length(titulo) between 2 and 80),
  texto text check (texto is null or char_length(texto) <= 1000),
  estado text not null default 'terminada' check (estado in ('montada', 'imprimada', 'proceso', 'terminada')),
  comando text check (comando is null or char_length(comando) <= 60),
  agente text check (agente is null or char_length(agente) <= 60),
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);
create index if not exists trabajos_grupo_idx on public.trabajos (grupo, creado desc);

create table if not exists public.trabajo_fotos (
  id uuid primary key default gen_random_uuid(),
  trabajo uuid not null references public.trabajos (id) on delete cascade,
  ruta text not null check (char_length(ruta) <= 200),
  mini text check (mini is null or char_length(mini) <= 200),
  alt text check (alt is null or char_length(alt) <= 200),
  orden int not null default 0
);
create index if not exists trabajo_fotos_idx on public.trabajo_fotos (trabajo, orden);
create index if not exists trabajo_fotos_ruta_idx on public.trabajo_fotos (ruta);

create table if not exists public.trabajo_enlaces (
  id uuid primary key default gen_random_uuid(),
  trabajo uuid not null references public.trabajos (id) on delete cascade,
  tipo text not null check (tipo in ('producto', 'video', 'guia')),
  nombre text not null check (char_length(nombre) between 1 and 80),
  url text not null check (char_length(url) <= 500 and url ~ '^https://[^[:space:]<>"]+$'),
  nota text check (nota is null or char_length(nota) <= 200),
  orden int not null default 0
);
create index if not exists trabajo_enlaces_idx on public.trabajo_enlaces (trabajo, orden);

create table if not exists public.trabajo_marcas (
  trabajo uuid not null references public.trabajos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  tipo text not null check (tipo in ('gusta', 'guardado')),
  creado timestamptz not null default now(),
  primary key (trabajo, usuario, tipo)
);

create table if not exists public.trabajo_comentarios (
  id uuid primary key default gen_random_uuid(),
  trabajo uuid not null references public.trabajos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  texto text not null check (char_length(texto) between 1 and 1000),
  creado timestamptz not null default now()
);
create index if not exists trabajo_comentarios_idx on public.trabajo_comentarios (trabajo, creado);

create table if not exists public.avisos (
  id bigint generated always as identity primary key,
  usuario uuid not null references auth.users (id) on delete cascade,
  de uuid references auth.users (id) on delete cascade,
  grupo uuid references public.grupos (id) on delete cascade,
  tipo text not null check (tipo in ('respuesta', 'comentario', 'gusta', 'evento', 'anuncio', 'invitacion', 'aceptada', 'distincion', 'traspaso')),
  ref uuid,
  texto text check (texto is null or char_length(texto) <= 140),
  leido boolean not null default false,
  creado timestamptz not null default now()
);
create index if not exists avisos_usuario_idx on public.avisos (usuario, creado desc);
create index if not exists avisos_ref_idx on public.avisos (ref);
-- quitar y volver a poner un «me gusta», o soltar y volver a fijar un anuncio, no avisa dos veces
create unique index if not exists avisos_una_vez_uq on public.avisos (usuario, tipo, ref, de) where tipo in ('gusta', 'anuncio');

create or replace function public.grupo_de_trabajo(t uuid) returns uuid
  language sql stable security definer set search_path = public as
$$ select grupo from public.trabajos where id = t $$;

-- Crear (t nulo) o cambiar una ficha con sus fotos y enlaces. Una ficha solo la cambia quien la hizo.
-- d: { titulo, texto, estado, comando, agente, fotos: [{ ruta, mini, alt }], enlaces: [{ tipo, nombre, url, nota }] }
create or replace function public.guardar_trabajo(g uuid, t uuid, d jsonb) returns uuid
  language plpgsql security definer set search_path = public as
$$
declare yo uuid := auth.uid(); r public.trabajos; tid uuid; x jsonb; k int := 0; nf int; ne int;
begin
  if yo is null then raise exception 'Hay que iniciar sesión'; end if;
  nf := case when jsonb_typeof(d -> 'fotos') = 'array' then jsonb_array_length(d -> 'fotos') else 0 end;
  ne := case when jsonb_typeof(d -> 'enlaces') = 'array' then jsonb_array_length(d -> 'enlaces') else 0 end;
  if char_length(trim(coalesce(d ->> 'titulo', ''))) not between 2 and 80 then raise exception 'El título debe tener entre 2 y 80 caracteres'; end if;
  if char_length(coalesce(d ->> 'texto', '')) > 1000 then raise exception 'La descripción no puede pasar de 1000 caracteres'; end if;
  if coalesce(d ->> 'estado', 'terminada') not in ('montada', 'imprimada', 'proceso', 'terminada') then raise exception 'Estado no válido'; end if;
  if nf < 1 then raise exception 'Añade al menos una foto'; end if;
  if nf > 10 then raise exception 'Una ficha admite hasta 10 fotos'; end if;
  if ne > 20 then raise exception 'Una ficha admite hasta 20 enlaces'; end if;

  if t is null then
    if not public.es_miembro(g) then raise exception 'No eres miembro de esa comunidad'; end if;
    insert into public.trabajos (grupo, usuario, titulo, texto, estado, comando, agente)
    values (g, yo, trim(d ->> 'titulo'), nullif(trim(coalesce(d ->> 'texto', '')), ''), coalesce(d ->> 'estado', 'terminada'),
            nullif(d ->> 'comando', ''), nullif(d ->> 'agente', ''))
    returning id into tid;
  else
    select * into r from public.trabajos where id = t;
    if r.id is null then raise exception 'Esa ficha ya no existe'; end if;
    if r.usuario <> yo then raise exception 'Solo puede cambiar la ficha quien la hizo'; end if;
    if not public.es_miembro(r.grupo) then raise exception 'No eres miembro de esa comunidad'; end if;
    tid := t;
    update public.trabajos set titulo = trim(d ->> 'titulo'), texto = nullif(trim(coalesce(d ->> 'texto', '')), ''), estado = coalesce(d ->> 'estado', 'terminada'),
      comando = nullif(d ->> 'comando', ''), agente = nullif(d ->> 'agente', ''), actualizado = now() where id = t;
    delete from public.trabajo_fotos where trabajo = t;
    delete from public.trabajo_enlaces where trabajo = t;
  end if;

  for x in select value from jsonb_array_elements(d -> 'fotos') loop
    -- cada uno solo puede usar imágenes de su propia carpeta del almacenamiento
    if coalesce(x ->> 'ruta', '') not like yo::text || '/%' or (x ->> 'mini' is not null and x ->> 'mini' not like yo::text || '/%') then raise exception 'Foto no válida'; end if;
    insert into public.trabajo_fotos (trabajo, ruta, mini, alt, orden) values (tid, x ->> 'ruta', x ->> 'mini', nullif(trim(left(coalesce(x ->> 'alt', ''), 200)), ''), k);
    k := k + 1;
  end loop;
  if ne > 0 then
    k := 0;
    for x in select value from jsonb_array_elements(d -> 'enlaces') loop
      if coalesce(x ->> 'tipo', '') not in ('producto', 'video', 'guia') then raise exception 'Tipo de enlace no válido'; end if;
      if coalesce(x ->> 'url', '') !~ '^https://[^[:space:]<>"]+$' or char_length(x ->> 'url') > 500 then raise exception 'Hay un enlace que no es válido: tiene que empezar por https://'; end if;
      insert into public.trabajo_enlaces (trabajo, tipo, nombre, url, nota, orden)
      values (tid, x ->> 'tipo', left(coalesce(nullif(trim(coalesce(x ->> 'nombre', '')), ''), 'Enlace'), 80), x ->> 'url', nullif(trim(left(coalesce(x ->> 'nota', ''), 200)), ''), k);
      k := k + 1;
    end loop;
  end if;
  return tid;
end $$;

-- Comentarios: mismo límite que el tablón (250 caracteres; 1000 quien administra)
create or replace function public.reglas_comentario() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then return new; end if;
  if char_length(new.texto) > 250 and not public.es_admin_grupo(public.grupo_de_trabajo(new.trabajo)) then
    raise exception 'El comentario no puede pasar de 250 caracteres';
  end if;
  return new;
end $$;
drop trigger if exists comentarios_reglas on public.trabajo_comentarios;
create trigger comentarios_reglas before insert on public.trabajo_comentarios for each row execute function public.reglas_comentario();

-- Una publicación solo puede llevar imágenes de la carpeta de quien la publica
-- (si no, quien administra una comunidad podría borrar fotos ajenas enlazándolas en ella)
create or replace function public.reglas_imagen() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then return new; end if;
  if (new.imagen is not null and new.imagen not like new.usuario::text || '/%') or (new.mini is not null and new.mini not like new.usuario::text || '/%') then
    raise exception 'Foto no válida';
  end if;
  return new;
end $$;
drop trigger if exists publicaciones_imagen on public.publicaciones;
create trigger publicaciones_imagen before insert on public.publicaciones for each row execute function public.reglas_imagen();

-- ── Avisos ───────────────────────────────────────────────────
-- Crea un aviso. No avisa a uno mismo ni a quien ya no está en la comunidad.
create or replace function public.avisar(u uuid, quien uuid, g uuid, t text, r uuid, x text) returns void
  language plpgsql security definer set search_path = public as
$$
begin
  if u is null or u = quien then return; end if;
  if g is not null and not exists (select 1 from public.miembros m where m.grupo = g and m.usuario = u) then return; end if;
  insert into public.avisos (usuario, de, grupo, tipo, ref, texto) values (u, quien, g, t, r, left(x, 140)) on conflict do nothing;
end $$;

create or replace function public.avisos_publicacion() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if tg_op = 'INSERT' and new.respuesta_a is not null then       -- a quien escribió el mensaje y a quienes ya habían respondido
    perform public.avisar(x.usuario, new.usuario, new.grupo, 'respuesta', new.respuesta_a, new.texto)
      from (select usuario from public.publicaciones where id = new.respuesta_a
            union select usuario from public.publicaciones where respuesta_a = new.respuesta_a) x;
  elsif new.fijada and (tg_op = 'INSERT' or not old.fijada) then
    perform public.avisar(m.usuario, coalesce(auth.uid(), new.usuario), new.grupo, 'anuncio', new.id, new.texto) from public.miembros m where m.grupo = new.grupo;
  end if;
  return null;
end $$;
drop trigger if exists publicaciones_avisos on public.publicaciones;
create trigger publicaciones_avisos after insert or update of fijada on public.publicaciones for each row execute function public.avisos_publicacion();

create or replace function public.avisos_comentario() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  perform public.avisar(x.usuario, new.usuario, public.grupo_de_trabajo(new.trabajo), 'comentario', new.trabajo, new.texto)
    from (select usuario from public.trabajos where id = new.trabajo
          union select usuario from public.trabajo_comentarios where trabajo = new.trabajo) x;
  return null;
end $$;
drop trigger if exists comentarios_avisos on public.trabajo_comentarios;
create trigger comentarios_avisos after insert on public.trabajo_comentarios for each row execute function public.avisos_comentario();

create or replace function public.avisos_marca() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if new.tipo = 'gusta' then
    perform public.avisar(t.usuario, new.usuario, t.grupo, 'gusta', t.id, t.titulo) from public.trabajos t where t.id = new.trabajo;
  end if;
  return null;
end $$;
drop trigger if exists marcas_avisos on public.trabajo_marcas;
create trigger marcas_avisos after insert on public.trabajo_marcas for each row execute function public.avisos_marca();

create or replace function public.avisos_evento() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  perform public.avisar(m.usuario, new.creador, new.grupo, 'evento', new.id, new.titulo) from public.miembros m where m.grupo = new.grupo;
  return null;
end $$;
drop trigger if exists eventos_avisos on public.eventos;
create trigger eventos_avisos after insert on public.eventos for each row execute function public.avisos_evento();

create or replace function public.avisos_invitacion() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if tg_op = 'INSERT' then perform public.avisar(new.para, new.de, null, 'invitacion', new.id, new.mensaje);
  elsif new.estado = 'aceptada' and old.estado <> 'aceptada' then perform public.avisar(new.de, new.para, null, 'aceptada', new.id, new.mensaje);
  end if;
  return null;
end $$;
drop trigger if exists invitaciones_avisos on public.invitaciones;
create trigger invitaciones_avisos after insert or update of estado on public.invitaciones for each row execute function public.avisos_invitacion();

create or replace function public.avisos_distincion() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  perform public.avisar(new.usuario, new.otorgada_por, new.grupo, 'distincion', new.id, new.titulo);
  return null;
end $$;
drop trigger if exists distinciones_avisos on public.distinciones;
create trigger distinciones_avisos after insert on public.distinciones for each row execute function public.avisos_distincion();

-- Al borrar algo se borran los avisos que llevaban a ello
create or replace function public.avisos_limpiar() returns trigger
  language plpgsql security definer set search_path = public as
$$ begin delete from public.avisos where ref = old.id; return null; end $$;
do $$
declare t text;
begin
  foreach t in array array['publicaciones', 'trabajos', 'eventos', 'invitaciones', 'distinciones'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_avisos_limpiar', t);
    execute format('create trigger %I after delete on public.%I for each row execute function public.avisos_limpiar()', t || '_avisos_limpiar', t);
  end loop;
end $$;

-- Marcar todo como leído. De paso borra los avisos de más de 60 días.
create or replace function public.avisos_leidos() returns void
  language sql security definer set search_path = public as
$$
  delete from public.avisos where usuario = auth.uid() and creado < now() - interval '60 days';
  update public.avisos set leido = true where usuario = auth.uid() and not leido;
$$;

-- ── Invitación con enlace ────────────────────────────────────
-- Nombre de la comunidad de un código, para preguntar antes de unirse
create or replace function public.ver_invitacion(c text)
  returns table (id uuid, nombre text, descripcion text, miembros bigint, ya boolean)
  language plpgsql stable security definer set search_path = public as
$$
begin
  if auth.uid() is null then raise exception 'Hay que iniciar sesión'; end if;
  return query select g.id, g.nombre, g.descripcion, (select count(*) from public.miembros m where m.grupo = g.id), public.es_miembro(g.id)
    from public.grupos g where g.codigo = upper(trim(c));
end $$;

-- ── Traspaso de una comunidad ────────────────────────────────
-- El fundador se la pasa a otro miembro y se queda como administrador
create or replace function public.traspasar_grupo(g uuid, u uuid) returns void
  language plpgsql security definer set search_path = public as
$$
declare f uuid; n text;
begin
  select creador, nombre into f, n from public.grupos where id = g;
  if f is null then raise exception 'La comunidad no existe'; end if;
  if auth.uid() is distinct from f and not public.es_admin() then raise exception 'Solo el fundador puede traspasar la comunidad'; end if;
  if u = f then raise exception 'Esa persona ya es el fundador'; end if;
  if not exists (select 1 from public.miembros m where m.grupo = g and m.usuario = u) then raise exception 'Ese jugador no está en la comunidad'; end if;
  update public.miembros set rol = 'admin' where grupo = g and usuario in (u, f);
  update public.grupos set creador = u where id = g;
  perform public.avisar(u, auth.uid(), g, 'traspaso', g, n);
end $$;

-- Si se borra la cuenta del fundador, la comunidad pasa a su administrador más antiguo o, si no hay, al miembro más antiguo.
-- Solo desaparece si no queda nadie. Vale para cualquier forma de borrar la cuenta (la app, el panel o Supabase).
create or replace function public.heredar_grupos() returns trigger
  language plpgsql security definer set search_path = public as
$$
declare r record; n uuid;
begin
  for r in select id, nombre from public.grupos where creador = old.id loop
    select m.usuario into n from public.miembros m where m.grupo = r.id and m.usuario <> old.id order by (m.rol = 'admin') desc, m.desde limit 1;
    if n is not null then
      update public.miembros set rol = 'admin' where grupo = r.id and usuario = n;
      update public.grupos set creador = n where id = r.id;
      perform public.avisar(n, null, r.id, 'traspaso', r.id, r.nombre);
    end if;
  end loop;
  return old;
end $$;
drop trigger if exists al_borrarse on auth.users;
create trigger al_borrarse before delete on auth.users for each row execute function public.heredar_grupos();

-- ── Permisos ─────────────────────────────────────────────────
alter table public.trabajos            enable row level security;
alter table public.trabajo_fotos       enable row level security;
alter table public.trabajo_enlaces     enable row level security;
alter table public.trabajo_marcas      enable row level security;
alter table public.trabajo_comentarios enable row level security;
alter table public.avisos              enable row level security;

-- fichas: las ven los miembros; se crean y cambian con guardar_trabajo(); las borra quien las hizo o quien administra
drop policy if exists trabajos_ver on public.trabajos;
create policy trabajos_ver on public.trabajos for select to authenticated using (public.es_miembro(grupo) or public.es_admin());
drop policy if exists trabajos_borrar on public.trabajos;
create policy trabajos_borrar on public.trabajos for delete to authenticated using (usuario = auth.uid() or public.es_admin_grupo(grupo));
drop policy if exists trabajo_fotos_ver on public.trabajo_fotos;
create policy trabajo_fotos_ver on public.trabajo_fotos for select to authenticated using (public.es_miembro(public.grupo_de_trabajo(trabajo)) or public.es_admin());
drop policy if exists trabajo_enlaces_ver on public.trabajo_enlaces;
create policy trabajo_enlaces_ver on public.trabajo_enlaces for select to authenticated using (public.es_miembro(public.grupo_de_trabajo(trabajo)) or public.es_admin());

drop policy if exists marcas_ver on public.trabajo_marcas;
create policy marcas_ver on public.trabajo_marcas for select to authenticated
  using (usuario = auth.uid() or (tipo = 'gusta' and (public.es_miembro(public.grupo_de_trabajo(trabajo)) or public.es_admin())));
drop policy if exists marcas_poner on public.trabajo_marcas;
create policy marcas_poner on public.trabajo_marcas for insert to authenticated with check (usuario = auth.uid() and public.es_miembro(public.grupo_de_trabajo(trabajo)));
drop policy if exists marcas_quitar on public.trabajo_marcas;
create policy marcas_quitar on public.trabajo_marcas for delete to authenticated using (usuario = auth.uid());

drop policy if exists comentarios_ver on public.trabajo_comentarios;
create policy comentarios_ver on public.trabajo_comentarios for select to authenticated using (public.es_miembro(public.grupo_de_trabajo(trabajo)) or public.es_admin());
drop policy if exists comentarios_crear on public.trabajo_comentarios;
create policy comentarios_crear on public.trabajo_comentarios for insert to authenticated with check (usuario = auth.uid() and public.es_miembro(public.grupo_de_trabajo(trabajo)));
drop policy if exists comentarios_borrar on public.trabajo_comentarios;
create policy comentarios_borrar on public.trabajo_comentarios for delete to authenticated
  using (usuario = auth.uid() or public.es_admin_grupo(public.grupo_de_trabajo(trabajo)));

drop policy if exists avisos_ver on public.avisos;
create policy avisos_ver on public.avisos for select to authenticated using (usuario = auth.uid());

revoke all on public.trabajos, public.trabajo_fotos, public.trabajo_enlaces, public.trabajo_marcas, public.trabajo_comentarios, public.avisos from anon, authenticated;
grant select, delete on public.trabajos to authenticated;
grant select on public.trabajo_fotos, public.trabajo_enlaces, public.avisos to authenticated;
grant select, insert, delete on public.trabajo_marcas, public.trabajo_comentarios to authenticated;

-- las funciones internas (disparadores y avisar) no se pueden llamar desde fuera
revoke execute on function public.reglas_comentario(), public.reglas_imagen(), public.avisar(uuid, uuid, uuid, text, uuid, text), public.avisos_publicacion(),
  public.avisos_comentario(), public.avisos_marca(), public.avisos_evento(), public.avisos_invitacion(), public.avisos_distincion(), public.avisos_limpiar(),
  public.heredar_grupos() from public, anon, authenticated;
revoke execute on function public.grupo_de_trabajo(uuid), public.guardar_trabajo(uuid, uuid, jsonb), public.avisos_leidos(), public.ver_invitacion(text),
  public.traspasar_grupo(uuid, uuid) from public, anon;
grant execute on function public.grupo_de_trabajo(uuid), public.guardar_trabajo(uuid, uuid, jsonb), public.avisos_leidos(), public.ver_invitacion(text),
  public.traspasar_grupo(uuid, uuid) to authenticated;

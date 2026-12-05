-- CURDA Gym · apagar a própria conta pelo app (exigência da App Store e do Google Play)
-- Cole em: Supabase > SQL Editor > New query > Run. Pode rodar mais de uma vez.
create or replace function public.delete_my_account() returns text
language plpgsql security definer set search_path = public, auth as $$
declare
  u uuid := auth.uid();
  em text := lower(auth.jwt() ->> 'email');
  adm uuid;
begin
  if u is null then return 'noauth'; end if;
  -- o dono do app (admin) não se apaga por aqui, para o time não ficar sem administrador
  if exists (select 1 from public.staff where lower(email) = em and role = 'admin') then return 'admin'; end if;

  -- dados pessoais: perfil, treinos, pós-jogo, nutrição, kine, comentários sobre a pessoa
  delete from public.docs
   where path = 'roster/' || u::text
      or path like 'team/all/' || u::text || '/%'
      or path like 'data/users/' || u::text || '/%';

  -- o que a pessoa criou para o time (escalação, agenda, mural) fica, passando para o admin
  select id into adm from auth.users
   where lower(email) in (select lower(email) from public.staff where role = 'admin') limit 1;
  if adm is not null then
    update public.docs set owner = adm where owner = u;
  else
    delete from public.docs where owner = u;
  end if;

  delete from public.staff where lower(email) = em;
  begin
    delete from storage.objects where bucket_id = 'nutri' and (owner = u or name like u::text || '/%');
  exception when others then null;  -- se o Supabase bloquear, o app já apagou os arquivos antes
  end;
  delete from auth.users where id = u;
  return 'ok';
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

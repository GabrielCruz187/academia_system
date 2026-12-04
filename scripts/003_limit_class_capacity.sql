-- Trava no banco: impede passar de 20 matrículas por turma do Infantil 1,
-- mesmo que duas pessoas enviem o formulário ao mesmo tempo.
create or replace function public.enforce_infantil1_capacity()
returns trigger
language plpgsql
as $$
begin
  if new.selected_class like '%Infantil 1%' then
    -- serializa as matrículas da mesma turma
    perform pg_advisory_xact_lock(hashtext(new.selected_class));
    if (select count(*) from public.enrollments where selected_class = new.selected_class) >= 20 then
      raise exception 'Turma esgotada' using errcode = 'P0001';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists enrollments_capacity_check on public.enrollments;
create trigger enrollments_capacity_check
  before insert on public.enrollments
  for each row execute function public.enforce_infantil1_capacity();

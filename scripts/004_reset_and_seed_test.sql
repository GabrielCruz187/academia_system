-- ATENÇÃO: este script APAGA TODAS as matrículas (e as mensalidades ligadas a elas).
-- Faça o backup (Table Editor -> Export CSV) antes de rodar.
-- Rode no SQL Editor do Supabase.

-- 1) Apaga tudo (monthly_payments some junto por causa do ON DELETE CASCADE)
delete from public.enrollments;

-- 2) 19 matrículas de teste na turma Infantil 1 de TERÇA (sobra 1 vaga de 20)
insert into public.enrollments
  (full_name, address, phone, cpf, date_of_birth, age, selected_class, shift, payment_status)
select
  'TESTE ' || lpad(n::text, 2, '0'),
  'Endereço de teste',
  '11900000000',
  '99999999' || lpad(n::text, 3, '0'),   -- CPFs falsos: 99999999001 ... 99999999019
  date '2020-06-15',                     -- aluna de ~6 anos
  6,
  'Terça-feira de manhã, 10:00 - Infantil 1 (4, 5 e 6 anos)',
  '',
  'aguardando_pagamento'
from generate_series(1, 19) as n;

-- 3) Conferência: deve mostrar 19 na turma de terça
select selected_class, count(*) from public.enrollments group by selected_class;

-- ---------------------------------------------------------------
-- Para limpar os testes depois:
--   delete from public.enrollments where full_name like 'TESTE %';
-- ---------------------------------------------------------------

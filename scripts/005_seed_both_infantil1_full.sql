-- Deixa as DUAS turmas do Infantil 1 lotadas (20 em cada) para testar o "Esgotado".
-- Rode no SQL Editor do Supabase. Só mexe nas linhas de teste (nome começa com "TESTE").

-- 1) Remove testes anteriores
delete from public.enrollments where full_name like 'TESTE %';

-- 2) 20 matrículas na turma de TERÇA
insert into public.enrollments
  (full_name, address, phone, cpf, date_of_birth, age, selected_class, shift, payment_status)
select
  'TESTE TER ' || lpad(n::text, 2, '0'),
  'Endereço de teste',
  '11900000000',
  '99999999' || lpad(n::text, 3, '0'),   -- 99999999001 ... 99999999020
  date '2020-06-15',
  6,
  'Terça-feira de manhã, 10:00 - Infantil 1 (4, 5 e 6 anos)',
  '',
  'aguardando_pagamento'
from generate_series(1, 20) as n;

-- 3) 20 matrículas na turma de SÁBADO
insert into public.enrollments
  (full_name, address, phone, cpf, date_of_birth, age, selected_class, shift, payment_status)
select
  'TESTE SAB ' || lpad(n::text, 2, '0'),
  'Endereço de teste',
  '11900000000',
  '99999998' || lpad(n::text, 3, '0'),   -- 99999998001 ... 99999998020
  date '2020-06-15',
  6,
  'Sábado de manhã, 9:00 - Infantil 1 (4, 5 e 6 anos)',
  '',
  'aguardando_pagamento'
from generate_series(1, 20) as n;

-- 4) Conferência: deve mostrar 20 em cada turma
select selected_class, count(*) from public.enrollments group by selected_class;

-- Para limpar depois:
--   delete from public.enrollments where full_name like 'TESTE %';

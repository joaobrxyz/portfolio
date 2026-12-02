-- Ordem de exibição dos projetos e certificados (1 = aparece primeiro)
-- Rodar no Supabase: SQL Editor > New query > colar tudo > Run
-- Para mudar a ordem no futuro, é só editar a coluna "Priority" no Table Editor.

alter table projects     add column if not exists "Priority" int;
alter table certificates add column if not exists "Priority" int;

-- Projetos
update projects set "Priority" = 1 where id = 1;  -- StudyHub: produto real em produção, com pagamentos
update projects set "Priority" = 2 where id = 4;  -- Conecta Saúde: microsserviços, gateway, JWT, Docker
update projects set "Priority" = 3 where id = 3;  -- Equipe Resilience: freelance para cliente real, deploy em cloud
update projects set "Priority" = 4 where id = 2;  -- Anota+: app Android acadêmico com IA

-- Certificados (foco em backend Java; os 6 primeiros aparecem sem clicar em "Ver Mais" no computador, os 4 primeiros no celular)
update certificates set "Priority" = 1  where id = 19; -- Microsserviços na prática: Java e Spring
update certificates set "Priority" = 2  where id = 1;  -- Formação Java e Spring Boot
update certificates set "Priority" = 3  where id = 20; -- Microsserviços: mensageria com RabbitMQ
update certificates set "Priority" = 4  where id = 21; -- Microsserviços: IaC com CDK e deploy na AWS
update certificates set "Priority" = 5  where id = 23; -- Docker
update certificates set "Priority" = 6  where id = 22; -- Microsserviços: padrões de projeto
update certificates set "Priority" = 7  where id = 3;  -- Formação Java Web com Spring Boot
update certificates set "Priority" = 8  where id = 24; -- Inglês CNA Intermediate
update certificates set "Priority" = 9  where id = 6;  -- Do Bug ao Bounty (segurança)
update certificates set "Priority" = 10 where id = 2;  -- Formação Java com Orientação a Objetos
update certificates set "Priority" = 11 where id = 14; -- Git e GitHub
update certificates set "Priority" = 12 where id = 18; -- Excel

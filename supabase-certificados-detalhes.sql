-- Detalhes dos certificados (tela que abre ao clicar no certificado)
-- Rodar no Supabase: SQL Editor > New query > colar tudo > Run

alter table certificates
  add column if not exists "Title"         text,
  add column if not exists "Issuer"        text,
  add column if not exists "IssuedAt"      date,
  add column if not exists "Hours"         int,
  add column if not exists "Description"   text,
  add column if not exists "Skills"        text[],
  add column if not exists "Topics"        text[],
  add column if not exists "CredentialId"  text,
  add column if not exists "CredentialUrl" text;

update certificates set
  "Title" = 'Microsserviços na prática: implementando com Java e Spring', "Issuer" = 'Alura', "IssuedAt" = '2026-07-03', "Hours" = 10,
  "Description" = 'Implementação de uma arquitetura de microsserviços com Java e Spring, do primeiro serviço até a integração entre eles, com descoberta de serviços, API Gateway e balanceamento de carga.',
  "Skills" = array['Microsserviços','Java','Spring Boot','Spring Cloud'],
  "Topics" = array['Considerações iniciais','Colocando a mão na massa','Finalizando a implementação','Serviço de descoberta','Gateway e Load balancer','Integração entre Microsserviços'],
  "CredentialId" = '6895a5a1-c6c3-4412-8878-b864ddab9990', "CredentialUrl" = 'https://cursos.alura.com.br/certificate/6895a5a1-c6c3-4412-8878-b864ddab9990'
where id = 19;

update certificates set
  "Title" = 'Microsserviços na prática: mensageria com RabbitMQ', "Issuer" = 'Alura', "IssuedAt" = '2026-07-17', "Hours" = 10,
  "Description" = 'Comunicação assíncrona entre microsserviços com RabbitMQ: padrão Pub/Sub, tratamento de falhas, resiliência e alta disponibilidade do broker.',
  "Skills" = array['Microsserviços','RabbitMQ','Mensageria','Spring Boot'],
  "Topics" = array['Requisições assíncronas','Padrão Pub/Sub','Aprimorando as mensagens','Falhas e resiliência','Alta disponibilidade'],
  "CredentialId" = '167ea24a-ffdd-4297-b76c-024921d599e7', "CredentialUrl" = 'https://cursos.alura.com.br/certificate/167ea24a-ffdd-4297-b76c-024921d599e7'
where id = 20;

update certificates set
  "Title" = 'Microsserviços na prática: IaC com CDK e deploy na AWS', "Issuer" = 'Alura', "IssuedAt" = '2026-07-11', "Hours" = 10,
  "Description" = 'Infraestrutura como código com AWS CDK para colocar microsserviços em containers no ar na AWS, incluindo verificação e monitoramento da aplicação.',
  "Skills" = array['Microsserviços','AWS','AWS CDK','Infraestrutura como Código','Docker'],
  "Topics" = array['Projeto inicial e containers','Partindo para o Cloud','Completando a infra','Projeto no ar','Verificação e monitoramento'],
  "CredentialId" = '20a00a37-fe8f-4cc2-bc3b-f6333ed5ada0', "CredentialUrl" = 'https://cursos.alura.com.br/certificate/20a00a37-fe8f-4cc2-bc3b-f6333ed5ada0'
where id = 21;

update certificates set
  "Title" = 'Microsserviços: padrões de projeto', "Issuer" = 'Alura', "IssuedAt" = '2026-06-03', "Hours" = 6,
  "Description" = 'Padrões de projeto para arquiteturas de microsserviços: como separar e integrar serviços, lidar com dados distribuídos e operar o sistema.',
  "Skills" = array['Microsserviços','Arquitetura de Software','Padrões de Projeto'],
  "Topics" = array['Conhecendo a arquitetura','Separando serviços','Integrando serviços','Lidando com dados','Operações'],
  "CredentialId" = '78f056d4-ca51-43f3-ba27-cd8bab3a1623', "CredentialUrl" = 'https://cursos.alura.com.br/certificate/78f056d4-ca51-43f3-ba27-cd8bab3a1623'
where id = 22;

update certificates set
  "Title" = 'Docker: criando e gerenciando containers', "Issuer" = 'Alura', "IssuedAt" = '2026-06-18', "Hours" = 10,
  "Description" = 'Fundamentos de Docker: criação de imagens, persistência de dados com volumes, comunicação entre containers por redes e orquestração com Docker Compose.',
  "Skills" = array['Docker','Docker Compose','Containers','DevOps'],
  "Topics" = array['Conhecendo o Docker','Os primeiros comandos','Criando e compreendendo imagens','Persistindo dados','Comunicação através de redes','Coordenando containers'],
  "CredentialId" = '217431ea-307c-495b-9f5b-8aa68d7107b2', "CredentialUrl" = 'https://cursos.alura.com.br/certificate/217431ea-307c-495b-9f5b-8aa68d7107b2'
where id = 23;

update certificates set
  "Title" = 'Inglês — CNA Intermediate', "Issuer" = 'CNA Idiomas', "IssuedAt" = '2026-07-04',
  "Description" = 'Conclusão do nível intermediário do curso de inglês da CNA, com foco em conversação, compreensão e escrita.',
  "Skills" = array['Inglês']
where id = 24;

update certificates set
  "Title" = 'Formação Java e Spring Boot', "Issuer" = 'Alura', "IssuedAt" = '2026-01-09', "Hours" = 32,
  "Description" = 'Formação com 3 cursos sobre desenvolvimento de APIs REST com Java e Spring Boot.',
  "Skills" = array['Java','Spring Boot','APIs REST']
where id = 1;

update certificates set
  "Title" = 'Formação Aprenda a programar em Java com Orientação a Objetos', "Issuer" = 'Alura', "IssuedAt" = '2025-04-15', "Hours" = 40,
  "Description" = 'Formação com 4 cursos sobre os fundamentos da linguagem Java e da Programação Orientada a Objetos.',
  "Skills" = array['Java','Orientação a Objetos']
where id = 2;

update certificates set
  "Title" = 'Formação Java Web: crie aplicações usando Spring Boot', "Issuer" = 'Alura', "IssuedAt" = '2025-09-14', "Hours" = 40,
  "Description" = 'Formação com 3 cursos sobre a construção de aplicações web com Java e Spring Boot.',
  "Skills" = array['Java','Spring Boot','Desenvolvimento Web']
where id = 3;

update certificates set
  "Title" = 'Do Bug ao Bounty', "Issuer" = 'Pato Academy', "IssuedAt" = '2025-02-01', "Hours" = 38,
  "Description" = 'Curso de segurança ofensiva voltado a Bug Bounty, com conteúdo teórico e exercícios práticos de identificação de vulnerabilidades em aplicações web.',
  "Skills" = array['Segurança da Informação','Bug Bounty','Segurança Web'],
  "CredentialId" = '202597FTZHUY7'
where id = 6;

update certificates set
  "Title" = 'Git e GitHub', "Issuer" = 'Estudonauta', "IssuedAt" = '2024-06-12', "Hours" = 20,
  "Description" = 'Controle de versão com Git e colaboração com GitHub, concluído com aproveitamento superior a 70%.',
  "Skills" = array['Git','GitHub','Controle de Versão'],
  "CredentialId" = '257F-1E731-1', "CredentialUrl" = 'https://www.estudonauta.com/validacao-de-certificado/'
where id = 14;

update certificates set
  "Title" = 'Excel Completo (Básico ao Avançado)', "Issuer" = 'Ninja do Excel', "IssuedAt" = '2022-03-05', "Hours" = 40,
  "Description" = 'Curso completo de Excel, do básico ao avançado, realizado entre junho de 2021 e março de 2022.',
  "Skills" = array['Excel','Análise de Dados']
where id = 18;

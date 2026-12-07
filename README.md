# SUMERIA 3.0 — base de autenticação

Publique os arquivos na raiz do GitHub Pages (main / root). Sem configuração, o campus continua em modo visitante, com progresso local e assistentes guiados.

## Ativar contas
1. Crie um projeto no Supabase. No SQL Editor, execute `supabase/schema.sql` uma única vez.
2. Em Authentication, habilite e-mail/senha e confirmação de e-mail. Configure Site URL e Redirect URLs com o endereço HTTPS do seu GitHub Pages.
3. Em `assets/config.js`, informe a URL do projeto e a chave pública publishable (ou anon legada). Nunca use service_role ou secret no navegador.
4. Publique e teste com duas contas de teste: cadastro, confirmação, login, conclusão, avaliação, saída e acesso em outro navegador. Verifique que uma conta não consegue ler os dados da outra.

Somente conclusão e nota são sincronizadas. Anotações permanecem locais; não use dispositivos compartilhados para informações privadas. O progresso visitante não é importado automaticamente. As notas são autodeclaradas pelo cliente, não servem como certificação verificável. Não há recuperação de senha na interface ainda.

## Antes de lançar
Revise LGPD, política de privacidade, exclusão de contas, acessibilidade, limites de e-mail e planos. Não recolha dados de crianças sem um processo adequado e responsável adulto. A integração de IA generativa ainda não está implementada: será necessário backend autenticado, limites de consumo, proteção de menores e avaliação de respostas. Não coloque chaves de IA no GitHub.

Apostila e identidade visual da versão anterior preservadas. Testes de integração dependem de projeto Supabase real.

## Versão 4.0
- Painel de jornada com XP derivado da conclusão e nota atual (100 XP por aula disponível e 20 por acerto), duas conquistas e nível.
- Ajuste de tamanho de texto persistente e leitura em voz alta de resumo da aula, conforme suporte do navegador.
- Mantém a configuração Supabase da v3 e os seis assistentes guiados. Não inclui Gemini real, certificados verificáveis nem painel administrativo. Não há ranking ou coleta adicional de dados.
- Teste manual após publicar: abra o painel, conclua a aula, faça a avaliação, retorne ao painel, teste A+ e a leitura. Configure Supabase conforme instruções anteriores antes de testar login.

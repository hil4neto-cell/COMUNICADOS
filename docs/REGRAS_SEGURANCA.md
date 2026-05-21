# Regras De Seguranca

- Nunca salvar senhas, tokens ou chaves secretas em arquivos do projeto.
- Chave anonima do Supabase pode ficar no frontend, desde que as regras RLS estejam corretas.
- Chaves de servico, APIs de IA e tokens privados devem ficar somente no Supabase, em variaveis seguras ou Edge Functions.
- Criacao de acessos e vinculos administrativos deve ser documentada para uso pelo SQL Editor do Supabase.
- Toda tabela sensivel deve ter Row Level Security habilitado.
- Gerente e encarregado so devem acessar municipios e sistemas vinculados ao proprio usuario.
- Gestao pode visualizar indicadores, mas edicoes operacionais devem ser controladas por permissao.


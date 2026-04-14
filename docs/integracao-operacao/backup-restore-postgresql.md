# Backup e Restore PostgreSQL (S006-T003)

## Objetivo
Definir rotina minima de recuperacao para reduzir risco operacional.

## Premissas
- Ambiente MVP com PostgreSQL.
- Procedimento executado por operador autorizado.

## Backup (exemplo)
1. Congelar janela de alteracao sensivel (quando necessario).
2. Executar dump:
   - `pg_dump -Fc -d <database> -f backup_mvp_<data>.dump`
3. Validar tamanho/geracao do arquivo.
4. Registrar checksum e metadata de execucao.

## Restore (exemplo)
1. Provisionar base alvo limpa.
2. Restaurar dump:
   - `pg_restore -d <database_alvo> backup_mvp_<data>.dump`
3. Executar validacoes pos-restore:
   - contagem basica de tabelas-chave;
   - amostragem de integridade referencial;
   - teste de login e consulta principal.

## Frequencia recomendada
- Backup diario em homologacao/producao MVP.
- Teste de restore recorrente (semanal em homologacao).

## Aceite
- Restore validado com sucesso em ambiente de teste.
- Evidencia registrada com data, operador e resultado.

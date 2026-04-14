# Workflow de Planejamento

## Quando usar
- Sempre que a tarefa for analise, definicao de escopo, decomposicao tecnica ou preparacao de execucao.

## Initialization (obrigatorio)
1. Verificar se `.copilot/memory/` possui os arquivos core definidos em `memory-bank-structure.md`.
2. Se faltar qualquer arquivo, executar na ordem:
   - `createMemoryBankDirectory`
   - `scaffoldMemoryBankStructure`
   - `populateMemoryBankFiles`
   - `initializeMemoryMap`
3. Ler todos os arquivos de `.copilot/core/`.
4. Ler todos os arquivos de `.copilot/memory/`.

## Passos do planejamento
1. Validar fonte de verdade pela ordem da constituicao.
2. Delimitar escopo com base na SPEC ativa.
3. Quebrar trabalho em etapas e riscos.
4. Definir criterios de aceite verificaveis.
5. Registrar plano no task log.

## Saidas obrigatorias
- Plano rastreavel por requisito/task.
- Lista de riscos e mitigacoes.
- Registro em `task-log.md`.

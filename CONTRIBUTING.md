# Contribuindo para o Diário do Trader

Obrigado por considerar contribuir para o Diário do Trader! Este documento fornece diretrizes para contribuições.

## 🚀 Como Contribuir

### 1. Fork o Projeto
- Faça um fork do repositório
- Clone seu fork localmente
- Crie uma branch para sua feature: `git checkout -b feature/nova-funcionalidade`

### 2. Desenvolvimento
- Instale as dependências: `npm install`
- Execute o projeto: `npm start`
- Faça suas alterações
- Teste suas mudanças

### 3. Commit
- Faça commits descritivos: `git commit -m "Adiciona nova funcionalidade X"`
- Use o padrão: `tipo(escopo): descrição`
- Exemplos:
  - `feat(diary): adiciona upload de múltiplas imagens`
  - `fix(pdf): corrige exportação de imagens`
  - `docs(readme): atualiza instruções de instalação`

### 4. Push e Pull Request
- Push para sua branch: `git push origin feature/nova-funcionalidade`
- Abra um Pull Request no GitHub
- Descreva suas mudanças detalhadamente

## 📋 Tipos de Contribuição

### 🐛 Reportar Bugs
- Use o template de issue para bugs
- Inclua passos para reproduzir
- Especifique versão do navegador/OS
- Adicione screenshots se relevante

### ✨ Sugerir Funcionalidades
- Use o template de feature request
- Descreva o problema que resolve
- Explique como deveria funcionar
- Considere casos de uso alternativos

### 💻 Contribuições de Código
- Melhorias de performance
- Novas funcionalidades
- Correções de bugs
- Melhorias na UI/UX
- Otimizações de código

### 📚 Documentação
- Melhorar README
- Adicionar comentários no código
- Criar guias de uso
- Traduzir documentação

## 🎯 Áreas de Foco

### Prioridade Alta
- [ ] Melhorias na análise de IA
- [ ] Otimizações de performance
- [ ] Correções de bugs críticos
- [ ] Melhorias na exportação PDF

### Prioridade Média
- [ ] Novas visualizações de dados
- [ ] Melhorias na interface
- [ ] Funcionalidades de backup
- [ ] Integração com APIs externas

### Prioridade Baixa
- [ ] Temas personalizados
- [ ] Funcionalidades experimentais
- [ ] Melhorias cosméticas
- [ ] Otimizações menores

## 🛠️ Setup de Desenvolvimento

### Pré-requisitos
- Node.js 16+
- npm ou yarn
- Git

### Instalação
```bash
git clone https://github.com/SEU-USUARIO/diario-do-trader.git
cd diario-do-trader
npm install
npm start
```

### Scripts Disponíveis
- `npm start` - Executa em modo desenvolvimento
- `npm build` - Cria build de produção
- `npm test` - Executa testes
- `npm run lint` - Verifica código

## 📝 Padrões de Código

### TypeScript
- Use tipos explícitos
- Evite `any` quando possível
- Documente interfaces complexas
- Siga convenções de nomenclatura

### React
- Use hooks funcionais
- Componentes pequenos e focados
- Props tipadas
- Evite re-renders desnecessários

### CSS
- Use CSS Modules
- Classes descritivas
- Responsive design
- Consistência visual

## 🧪 Testes

### Executar Testes
```bash
npm test
```

### Cobertura
```bash
npm run test:coverage
```

### Testes E2E
```bash
npm run test:e2e
```

## 📋 Checklist para Pull Requests

- [ ] Código segue padrões do projeto
- [ ] Testes passam
- [ ] Documentação atualizada
- [ ] Commits descritivos
- [ ] Branch atualizada com main
- [ ] Sem conflitos de merge
- [ ] Screenshots incluídos (se UI)
- [ ] Changelog atualizado

## 🏷️ Versionamento

Seguimos [Semantic Versioning](https://semver.org/):
- **MAJOR**: Mudanças incompatíveis
- **MINOR**: Novas funcionalidades compatíveis
- **PATCH**: Correções de bugs

## 📞 Suporte

- **Issues**: Para bugs e feature requests
- **Discussions**: Para perguntas e ideias
- **Email**: Para questões privadas

## 🙏 Reconhecimento

Contribuidores serão reconhecidos no README e releases.

---

**Obrigado por contribuir para o Diário do Trader!** 🚀

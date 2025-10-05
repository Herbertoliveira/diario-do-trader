# Diário do Trader

Um aplicativo moderno e intuitivo para traders monitorarem suas emoções e entenderem como elas afetam suas operações, oferecendo insights personalizados para melhorar o desempenho.

## 🎯 Objetivo

Ajudar traders a desenvolver disciplina emocional através do monitoramento sistemático de suas emoções antes e depois das operações, identificando padrões que podem impactar positivamente ou negativamente seus resultados.

## ✨ Funcionalidades Principais

### 📝 Registro Diário de Operações
- **Formulário intuitivo** para registro rápido de operações
- **Seleção de emoções** antes e depois da operação com ícones visuais
- **Classificação de resultados** (ganho, perda, neutro)
- **Campo de notas** para observações detalhadas
- **Upload de imagens** para prints dos gráficos (até 3 por operação)
- **Edição e exclusão** de registros existentes

### 🧠 Análise Emocional por IA
- **Análise automática** dos padrões emocionais
- **Alertas personalizados** baseados nos dados:
  - "Você tende a operar pior quando está ansioso"
  - "Suas melhores operações ocorrem quando você se sente confiante"
- **Sugestões específicas** para melhoria da disciplina emocional
- **Correlação entre emoções e resultados**

### 📈 Visualização de Padrões
- **Gráficos de evolução emocional** ao longo do tempo
- **Análise de correlação** entre emoções e resultados
- **Dashboard com métricas resumidas**:
  - Número total de operações
  - Taxa de acerto
  - Emoções predominantes
  - Melhores e piores emoções para trading

### 🎨 Interface Moderna
- **Design limpo e profissional** inspirado em apps de produtividade
- **Paleta de cores sóbria** com destaque para alertas importantes
- **Navegação intuitiva** com menu inferior
- **Modo escuro e claro** para melhor experiência
- **Animações suaves** e feedback visual

## 🚀 Tecnologias Utilizadas

- **React 18** com TypeScript
- **Framer Motion** para animações
- **Recharts** para visualizações de dados
- **Lucide React** para ícones
- **React Hot Toast** para notificações
- **jsPDF** para exportação de relatórios
- **CSS Modules** para estilização
- **LocalStorage** para persistência de dados

## 📱 Recursos Implementados

- ✅ **Notificações push** para lembretes de registro
- ✅ **Exportação de dados** em CSV e PDF
- ✅ **Modo escuro/claro** com preferência salva
- ✅ **Interface responsiva** para diferentes dispositivos
- ✅ **Upload de imagens** com preview e visualização
- ✅ **Análise estatística** em tempo real
- ✅ **Relatórios PDF** com imagens incluídas

## 🛠️ Instalação e Execução

1. **Clone o repositório**
   ```bash
   git clone https://github.com/SEU-USUARIO/diario-do-trader.git
   cd diario-do-trader
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute o projeto**
   ```bash
   npm start
   ```

4. **Acesse no navegador**
   ```
   http://localhost:3000
   ```

## 📊 Como Usar

### 1. Registro de Operações
- Acesse a aba "Diário"
- Clique em "Nova Operação"
- Preencha data, horário e selecione emoções
- Escolha o resultado e adicione notas
- **Anexe imagens** dos prints dos gráficos
- Salve a operação

### 2. Análise de Insights
- Acesse a aba "Insights"
- Visualize análises automáticas dos seus padrões
- Leia sugestões personalizadas para melhoria
- Monitore métricas de performance

### 3. Visualização de Dados
- Acesse a aba "Gráficos"
- Explore diferentes visualizações:
  - Evolução emocional ao longo do tempo
  - Distribuição de resultados
  - Correlações entre emoções e performance

### 4. Configurações
- Acesse a aba "Configurações"
- Alterne entre modo claro/escuro
- Configure notificações
- Exporte seus dados em CSV ou PDF
- Gerencie informações do app

## 🎨 Design System

### Cores Principais
- **Primária**: #2563eb (Azul)
- **Sucesso**: #10b981 (Verde)
- **Erro**: #ef4444 (Vermelho)
- **Neutro**: #6b7280 (Cinza)
- **Background**: #f8f9fa (Claro) / #1a1a1a (Escuro)

### Tipografia
- **Fonte**: System fonts (San Francisco, Segoe UI, Roboto)
- **Títulos**: 28px, 22px, 20px, 18px
- **Corpo**: 16px, 14px, 12px

### Componentes
- **Cards**: Bordas arredondadas, sombras sutis
- **Botões**: Estados hover, active, disabled
- **Formulários**: Validação visual, feedback imediato
- **Navegação**: Menu inferior fixo, ícones intuitivos

## 📈 Roadmap Futuro

- [ ] **Integração com APIs** de corretoras
- [ ] **Análise de sentimento** mais avançada
- [ ] **Sincronização em nuvem**
- [ ] **Modo offline** completo
- [ ] **Integração com calendário** para lembretes
- [ ] **Análise de padrões** por horário/dia da semana
- [ ] **Gamificação** com metas e conquistas
- [ ] **Relatórios personalizados** com filtros avançados

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests
- Melhorar a documentação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvido por

Desenvolvido com ❤️ para a comunidade de traders brasileiros, focando em disciplina emocional e melhoria contínua do desempenho.

---

**⚠️ Disclaimer**: Este aplicativo é uma ferramenta de apoio e não substitui a educação financeira adequada. Sempre faça suas próprias pesquisas antes de investir.

## 🚀 Deploy

### Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/SEU-USUARIO/diario-do-trader)

### Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SEU-USUARIO/diario-do-trader)

## 📸 Screenshots

### Dashboard Principal
![Dashboard](screenshots/dashboard.png)

### Registro de Operações
![Registro](screenshots/registro.png)

### Análise de Insights
![Insights](screenshots/insights.png)

### Gráficos e Visualizações
![Gráficos](screenshots/graficos.png)
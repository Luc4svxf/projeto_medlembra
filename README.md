# MedLembra — Sistema de Apoio Farmacológico

## Estrutura do Projeto Organizada

```text
MedLembra_Organizado/
├── index.html                  # Página inicial (Portal de apresentação Mobile + Web)
├── css/
│   └── style.css               # Estilos complementares e barra rápida de navegação
├── js/
│   └── app.js                  # Scripts de interação e feedbacks visuais
├── mobile/                     # Interface do Paciente / Idoso (60+)
│   ├── hoje.html               # Tela principal do dia ("Hoje")
│   ├── lembrete.html           # Alarme em tela cheia
│   ├── remedios.html           # Lista de remédios ("Sua caixinha")
│   ├── confirmacao.html        # Tela de confirmação ("Muito bem!")
│   └── ajuda.html              # Botão de emergência / contato com cuidador
├── web/                        # Interface do Cuidador Familiar
│   ├── painel.html             # Painel de monitoramento com semáforo
│   ├── cadastro.html           # Cadastro de novo medicamento com foto
│   └── historico.html          # Relatórios e gráfico semanal de adesão
└── docs/
    └── medlembra_design_system.md
```

## Como rodar no VS Code (Go Live)

1. Extraia esta pasta no seu computador.
2. Abra a pasta `MedLembra_Organizado` no **Visual Studio Code**.
3. Clique no arquivo `index.html` e pressione **Go Live** no canto inferior direito do VS Code (extensão Live Server).

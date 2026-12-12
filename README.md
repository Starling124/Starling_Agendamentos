# Starling Agendamentos

Aplicação front-end local para demonstração de uma plataforma de agendamento personalizável. Feita com HTML, CSS e JavaScript puro, sem bibliotecas externas, APIs ou backend.

## Páginas

- `index.html`: agendamento público, consulta por código e WhatsApp, revisão e impressão do comprovante.
- `admin.html`: painel profissional com login local, agenda, consulta de reservas, serviços, expediente, bloqueios, anotações e personalização com prévia ao vivo.

## Acesso local inicial

- E-mail: `admin@starling.local`
- Senha: `starling123`

As credenciais podem ser modificadas em **Conta e acesso**. Os dados são mantidos no `localStorage` do navegador.

## Executar localmente

Abra `index.html` diretamente ou sirva a pasta por HTTP, por exemplo:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000/` e `http://localhost:8000/admin.html`.

## Publicar no GitHub Pages

Envie o conteúdo desta pasta para a raiz do repositório e habilite GitHub Pages para a branch/pasta desejada. Os caminhos são relativos, portanto a aplicação funciona em raiz de domínio e em repositório de projeto.

## Funcionalidades incluídas

- Marca centralizada: nome principal, título, frase de apoio e cores são aplicados em toda a interface.
- Pré-visualização pública real no painel; atualiza durante a digitação e pode ser salva depois.
- Agendamento em etapas: serviço, data, horário, dados e confirmação.
- Limite de 60 dias, expediente por dia da semana, bloqueios por intervalo de datas/horas e prevenção de sobreposição.
- Identificador único por reserva e consulta autenticada pelo código + telefone.
- Comprovante imprimível em layout próprio.
- Agenda diária, semanal e mensal; consulta de reservas em aba independente; busca e status.
- Cadastro e edição de serviços, duração e preço.
- Anotações por pastas, pesquisa, fixação, até três imagens comprimidas e lembrete vinculado à nota.
- Tema claro/escuro com botão de dimensões fixas.
- Manifestos e service worker para instalação PWA e cache dos recursos estáticos.

## Escopo e armazenamento

Esta entrega é propositalmente local e adequada para testes de referência. Cada navegador possui seus próprios dados. O login é uma barreira demonstrativa no cliente, não autenticação segura. Não há sincronização entre aparelhos, concorrência entre clientes em dispositivos diferentes, cobrança, backup remoto, e-mail transacional ou push confiável quando o navegador está fechado. Para publicação como serviço comercial multiempresa, será necessário backend com autenticação e isolamento de dados.

As notificações de lembretes são verificadas enquanto o painel está aberto e o navegador permite notificações. Os lembretes pertencem a anotações; não existe cadastro de lembrete avulso.

O comprovante é um recibo de reserva, não uma nota fiscal tributária.

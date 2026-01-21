# 🌍 Voice Translator — JavaScript

Aplicação web de **tradução de idiomas** desenvolvida em **JavaScript puro**, com suporte a **reconhecimento de voz**, foco em **performance**, **experiência do usuário (UX)** e integração com **APIs externas**.

Este projeto foi inicialmente apresentado durante um **evento ao vivo do DevClub**, conduzido por **Rodolfo Mori**. Após o evento, o projeto foi **evoluído e aprimorado** por mim como forma de prática contínua e consolidação de conhecimentos em JavaScript.

---

## 🚀 Funcionalidades

- Tradução dinâmica de textos utilizando **API externa**
- Seleção de idioma de origem e destino
- **Inversão de idiomas** com um clique
- **Reconhecimento de voz (Speech-to-Text)** para entrada de texto via microfone
- Implementação de **debounce** para reduzir chamadas desnecessárias à API
- **Loading animado** durante o processo de tradução
- Tratamento de erros de requisição
- Interface simples, responsiva e intuitiva

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — estrutura da aplicação  
- **CSS3** — estilização e animações  
- **JavaScript (ES6+)** — lógica, eventos e manipulação do DOM  
- **Web Speech API** — reconhecimento de voz no navegador  
- **MyMemory Translation API** — serviço de tradução  

---

## 🎯 Conceitos Aplicados

- Programação assíncrona com `async/await`
- Consumo de APIs REST
- Manipulação avançada do DOM
- Boas práticas de UX e performance
- Debounce para otimização de requisições
- Tratamento de erros e feedback visual ao usuário

---


## ⚠️ Observações Importantes

- O reconhecimento de voz funciona melhor em navegadores baseados em **Chromium** (Google Chrome, Microsoft Edge).
- É necessário permitir o acesso ao **microfone** para utilizar a funcionalidade de voz.
- Para testes locais, recomenda-se usar **localhost** ou ambiente HTTPS.

---

## 📁 Estrutura do Projeto

```text
voice-translator-js/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── microfone.svg
│   └── traduzir.svg
└── README.md

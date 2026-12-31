<div align="center">

# 🏎️ Fórmula 1 Racing

**Portal da temporada 2025 da Fórmula 1: equipes, carros, pilotos e notícias em uma página só.**

[![Ver o site](https://img.shields.io/badge/ver%20o%20site-no%20ar-E10600?style=for-the-badge&logo=githubpages&logoColor=white)](https://jefsantana.github.io/Formula1/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Google%20Fonts-4285F4?style=flat-square&logo=googlefonts&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font%20Awesome-528DD7?style=flat-square&logo=fontawesome&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

<br>

<a href="https://jefsantana.github.io/Formula1/">
  <img src="docs/preview.webp" alt="Página inicial do Fórmula 1 Racing no computador e no celular" width="100%">
</a>

</div>

---

## 📋 Sobre o projeto

O **Fórmula 1 Racing** é um site de página única sobre a temporada 2025. Ele apresenta as 10 equipes do grid, os carros de cada uma, os 20 pilotos com seus números e atalhos para os principais portais de notícias de F1 no Brasil.

Foi feito com **HTML5, CSS3 e um pouco de JavaScript**, sem framework, com visual escuro, detalhes em vermelho e layout que se adapta do computador ao celular.

## 🖼️ Conheça as seções

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/secoes/home.webp" alt="Seção inicial com foto da Ferrari na chuva"><br>
      <b>Início</b><br><sub>Temporada 2025, botões de atalho e os números do campeonato</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/secoes/carros.webp" alt="Cards das equipes com os carros"><br>
      <b>Carros e tecnologia</b><br><sub>Um card por equipe com história, títulos e vitórias</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/secoes/equipes.webp" alt="Grid das equipes com logos e bandeiras"><br>
      <b>Equipes da temporada</b><br><sub>Logo, bandeira, carro e país de cada construtor</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/secoes/pilotos.webp" alt="Foto dos pilotos e cards com as duplas"><br>
      <b>Pilotos 2025</b><br><sub>Foto do grid e as duplas de cada equipe com seus números</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/secoes/noticias.webp" alt="Cards dos portais de notícias"><br>
      <b>Últimas notícias</b><br><sub>Atalhos para Motorsport, ESPN, Globo Esporte, Grande Prêmio e Auto Racing</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/secoes/rodape.webp" alt="Rodapé com navegação, recursos e newsletter"><br>
      <b>Rodapé</b><br><sub>Navegação, recursos, redes sociais e campo de newsletter</sub>
    </td>
  </tr>
</table>

## ✨ Funcionalidades

| | Recurso | Como funciona |
|---|---|---|
| 🧭 | **Menu fixo** | A barra do topo acompanha a rolagem, com efeito de vidro desfocado |
| 🔗 | **Navegação suave** | Os links do menu levam à seção com rolagem suave |
| 🏁 | **Cards das equipes** | Carro, cor da equipe, títulos e vitórias em cada card |
| 🎨 | **Cores por equipe** | Cada dupla de pilotos tem a faixa na cor da sua equipe |
| 📰 | **Portais de notícias** | Cards que abrem o portal em uma nova aba |
| 📱 | **Responsivo** | Grades que viram uma coluna no celular, com pontos de quebra em 1024, 768 e 480 px |
| 🏎️ | **Capa que se desmonta** | A foto da capa vira um carro 3D e se separa em peças ao rolar para baixo; ao voltar, ela se monta de novo |
| 🎬 | **Animações** | Entrada suave do texto inicial, cards que aparecem ao rolar a página e efeitos ao passar o mouse |

## 🛠️ Tecnologias

- **HTML5** com estrutura semântica (`nav`, `section`, `article`, `footer`)
- **CSS3** com variáveis, Grid, Flexbox, `backdrop-filter`, animações e media queries
- **Google Fonts**: Playfair Display nos títulos e Inter no texto
- **Font Awesome 6** nos ícones
- **JavaScript** puro para o menu do celular, o link ativo no menu, a capa (quadros em um `canvas`) e as animações ao rolar. Com "reduzir movimento" ligado no aparelho, a capa fica parada
- **WebP** nos quadros da capa e nas imagens dos carros, para o site abrir mais rápido
- **GitHub Pages** para publicar o site

## 📁 Estrutura

```text
Formula1/
├── index.html     # Página com todas as seções
├── styles.css     # Estilos, variáveis de cor e responsividade
├── script.js      # Menu do celular, link ativo, capa 3D e animações ao rolar
├── assets/        # Logos, carros, bandeiras, fotos e logos dos portais
│   ├── capa3d/      # Quadros do carro 3D da capa e o fundo sem o carro
│   └── otimizadas/  # Versões leves (WebP) das imagens dos carros
├── docs/          # Imagens deste README
└── Readme.md
```

## 🚀 Como rodar

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/jefsantana/Formula1.git
cd Formula1
```

Se preferir um servidor local:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## 🎨 Paleta de cores

| Cor | Uso | Variável |
|---|---|---|
| ![#E10600](https://img.shields.io/badge/-%23E10600-E10600?style=flat-square) | Vermelho principal | `--primary` |
| ![#0A0A0F](https://img.shields.io/badge/-%230A0A0F-0A0A0F?style=flat-square) | Fundo escuro | `--dark` |
| ![#15151E](https://img.shields.io/badge/-%2315151E-15151E?style=flat-square) | Cinza das seções | `--secondary` |

Para mudar as cores, edite as variáveis no `:root` do `styles.css`.

## 🗺️ Próximos passos

- [x] Fazer o botão de menu abrir os links no celular
- [ ] Ligar os links de Calendário, Resultados, Classificação e Estatísticas
- [ ] Fazer o campo de newsletter enviar o e-mail
- [x] Deixar as fotos da pasta `assets` mais leves para o site abrir mais rápido

## 📸 Créditos das imagens

As fotos, os carros e os logos das equipes, da Fórmula 1 e dos portais de notícias pertencem aos seus donos. O projeto foi feito para estudo e portfólio.

## 👨‍💻 Autor

Feito por **Jeferson Santana**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jeferson-santana-machado/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/jefsantana)

---

<div align="center">
<sub>⚡ Feito com paixão por Fórmula 1 e tecnologia · © 2025</sub>
</div>

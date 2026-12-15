# [PLAY](https://cainatrevisan.github.io/adugo/)

# Adugo
![Adugo](assets/adugo.png)

Versão digital do jogo de tabuleiro [Adugo](https://pt.wikipedia.org/wiki/Jogo_da_on%C3%A7a).
Também conhecido como Jogo da Onça.


Música do [Tallbeard Studios](https://tallbeard.itch.io/)
- Sketchbook 2024-08-01 do FREE Music Loop Bundle

## Build da Versão Desktop
- Instale a linguagem [odin](https://odin-lang.org/docs/install/)
- Vá até a pasta `adugo`
- Compile com `odin build src -out:bin/adugo.bin`
- Rode o executável `adugo` na pasta `bin`

## Build da Versão Web
- Instale a linguagem [odin](https://odin-lang.org/docs/install/)
- Vá até a pasta `adugo`
- Compile com `odin build src -out:web/adugo.wasm -target=js_wasm32`
- Abra um servidor web. Por exemplo, usando python: `python3 -m http.server`
- Abra o navegador e digite `http://localhost:8000/web/` na URL.

## Configurações
Na versão desktop o jogo pode ser configurado adicionando um arquivo `adugo.cfg` na mesma pasta
com o executável do jogo. As configurações são lidas e afetam o jogo mesmo durante sua execução.
Consulte [adugo.cfg](https://github.com/CainaTrevisan/adugo/blob/main/adugo.cfg) para ver as configurações possíveis.

# English
Digital version of the boardgame [Adugo](https://en.wikipedia.org/wiki/Adugo).
Also known as Jogo da Onça.

Music by [Tallbeard Studios](https://tallbeard.itch.io/)
- Sketchbook 2024-08-01 do FREE Music Loop Bundle

## Build Desktop Version
- Install the [odin language](https://odin-lang.org/docs/install/)
- Go to the directory `adugo`
- Compile with `odin build src -out:bin/adugo.bin`
- Run the executable `adugo` on the directory `bin`

## Build Web Version
- Install the [odin language](https://odin-lang.org/docs/install/)
- Go to the directory `adugo`
- Compile with `odin build src -out:web/adugo.wasm -target=js_wasm32`
- Open a web server. For Example, using python: `python3 -m http.server`
- Open a web browser and enter `http://localhost:8000/web/` on the URL.

## Configuration
The desktop version of the game can be configured by adding the file `àdugo.cfg` on the same directory
of the executable. Configurations are read and applied even during game execution.
See [adugo.cfg](https://github.com/CainaTrevisan/adugo/blob/main/adugo.cfg) for the configuration options.


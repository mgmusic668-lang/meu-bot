const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const PREFIXO = '!';
let comandosCustomizados = {};

// Carrega comandos salvos anteriormente
if (fs.existsSync('./comandos.json')) {
  comandosCustomizados = JSON.parse(fs.readFileSync('./comandos.json'));
}

client.on('ready', () => {
  console.log(`Bot online como ${client.user.tag}!`);
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  // Comando para criar novos comandos: !add [nome] [resposta]
  if (message.content.startsWith(PREFIXO + 'add')) {
    const partes = message.content.split(' ');
    const nomeComando = partes[1];
    const resposta = partes.slice(2).join(' ');

    if (!nomeComando || !resposta) {
      return message.reply('Use: !add nomecomando Resposta que ele vai dar');
    }

    comandosCustomizados[nomeComando] = resposta;
    fs.writeFileSync('./comandos.json', JSON.stringify(comandosCustomizados));
    return message.reply(`O comando **!${nomeComando}** foi criado com sucesso!`);
  }

  // Verifica se a mensagem é um comando que foi criado
  if (message.content.startsWith(PREFIXO)) {
    const cmd = message.content.slice(1);
    if (comandosCustomizados[cmd]) {
      message.channel.send(comandosCustomizados[cmd]);
    }
  }
});

client.login('MTUwNzg3NDUwMDA3Mzc1NDcyNQ.G8p0C2.EgYvvm5Eo-9rIljwwatEm4LSQBX1biAYGMeDgc');

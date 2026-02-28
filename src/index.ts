#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { BroadcastServer } from './server.js';
import { BroadcastClient } from './client.js';

const program = new Command();

program
    .name('broadcast')
    .description('CLI para un servidor de difusión con WebSockets')
    .version('1.0.0');

program
    .command('start')
    .description('Inicia el servidor de difusión')
    .option('-p, --port <number>', 'Puerto para el servidor', '8080')
    .action((options) => {
        const port = parseInt(options.port);
        console.log(chalk.green(`🚀 Iniciando servidor en el puerto ${port}...`));
        const server = new BroadcastServer(port);
        server.start();
    });


program
    .command('connect')
    .description('Se conecta al servidor de difusión')
    .option('-h, --host <string>', 'Host del servidor (ej: ws://localhost:8080)', 'ws://localhost:8080')
    .action((options) => {
        console.log(chalk.blue(`🔗 Conectando al servidor en ${options.host}...`));
        const client = new BroadcastClient(options.host);
        client.connect();
    });

program.parse(process.argv);
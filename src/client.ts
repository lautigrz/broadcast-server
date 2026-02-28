import { WebSocket } from "ws";

import readline from "readline";
import chalk from "chalk";

export class BroadcastClient {
    private ws: WebSocket | null = null;
    private rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: chalk.green("> ")
    })

    constructor(private host: string) { }

    connect() {
        this.ws = new WebSocket(this.host);

        this.ws.on("open", () => {
            console.log(chalk.green("Conectado al servidor"));
            this.rl.prompt();
        })

        this.ws.on("message", (data) => {
            const message = data.toString();
            readline.cursorTo(process.stdout, 0);
            console.log(chalk.blue(`${message}`));
            this.rl.prompt();
        })
        this.rl.on("line", (input) => {
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
                this.ws.send(input.toString());
            }
            this.rl.prompt();
        })

        this.rl.on("close", () => {
            this.ws?.close();
            process.exit(0);
        })
    }
}
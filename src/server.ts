import { WebSocketServer, WebSocket } from "ws";
import chalk from "chalk";
export class BroadcastServer {

    private clientes: Set<WebSocket> = new Set();

    constructor(private port: number) { }

    start() {
        const wss = new WebSocketServer({ port: this.port });

        console.log(chalk.green(`✅ Servidor WebSocket funcionando en ws://localhost:${this.port}`));

        wss.on("connection", (socket: WebSocket) => {
            this.clientes.add(socket);

            console.log(chalk.cyan(`Cliente conectado: ${this.clientes.size}`));

            socket.on("message", (data: Buffer, isBinary: boolean) => {
                const message = isBinary ? data : data.toString();
                this.broadcast(message.toString(), socket);
            })

            socket.on("close", () => {
                this.clientes.delete(socket);
                console.log(chalk.red(`Cliente desconectado: ${this.clientes.size}`));
            })

            socket.on("error", (error) => {
                console.log(chalk.red(`Error: ${error}`));
            })

        })

    }

    private broadcast(message: string, sender: WebSocket) {
        this.clientes.forEach((cliente) => {
            if (cliente !== sender && cliente.readyState === WebSocket.OPEN)
                cliente.send(message);
        })
    }

}


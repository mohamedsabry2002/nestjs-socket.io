import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody
} from '@nestjs/websockets';
import { OnModuleInit } from '@nestjs/common';
import { Server } from 'socket.io';
import { Client } from 'node_modules/socket.io/dist/client';
import { time } from 'console';

@WebSocketGateway()
export class ChatGateway implements OnModuleInit {

  @WebSocketServer()
  server: Server;

  onModuleInit() {
    this.server.on('connection', (Client) => {
      console.log(`client connected: ${Client.id}`);
    })
  }

  @SubscribeMessage('sendNewMessage')
  sendNewMessage(@MessageBody() data: string) {
    console.log('Message:', data);

    // broadcast لكل الناس
    this.server.emit('sendNewMessage', data);
  }


  @SubscribeMessage('sendSingleMessage')
  sendSingleMessage(@MessageBody() data: { targetClient:string; message:string }) {
    this.server.to(data.targetClient).emit('sendSingleMessage',data.message);
  }
}



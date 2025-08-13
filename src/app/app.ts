import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  signal,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { io } from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-root',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.Default,
})
export class App implements OnInit {
  public chatControl = new FormControl<string>('');
  private socket = io('ws://localhost:3000', {
    transports: ['websocket'],
  });

  protected readonly title = signal('chat-app-client');
  items: { id: string; message: string }[] = [
    {
      id: '1',
      message: 'Hi',
    },
  ];

  public ngOnInit(): void {
    this.socket.on('chat:message', (msg) => {
      this.items.push({
        id: uuidv4(),
        message: msg,
      });
      console.log(msg);
    });
  }

  public onSend(): void {
    const message = this.chatControl.value;
    this.socket.emit('chat:message', message);
    this.chatControl.patchValue('');
  }
}

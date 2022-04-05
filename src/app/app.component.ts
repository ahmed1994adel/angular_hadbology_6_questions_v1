import { Component } from '@angular/core';
import {Howl, Howler} from 'howler';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'HABDOLOGY';

  background = new Howl({
    src: 'assets/audio/background.mp3',
    loop:true
  });

  right = new Howl({
    src: 'assets/audio/right.mp3',
  });

  wrong = new Howl({
    src: 'assets/audio/wrong.mp3',
  });



}

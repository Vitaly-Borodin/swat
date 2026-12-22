import { Component, OnInit, signal } from '@angular/core';

import { Header } from './presentation/header/header/header';

@Component({
  selector: 'app-root',
  imports: [Header],
  templateUrl: 'app.html',
  styleUrl: 'app.scss'
})
export class App {
}

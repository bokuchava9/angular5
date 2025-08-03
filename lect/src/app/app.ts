import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { About } from './about/about';
import { Header } from './header/header';
import { Cart } from './cart/cart';
import { LogIn } from './log-in/log-in';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,About,RouterLink, Header,Cart,LogIn,Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lect');
}

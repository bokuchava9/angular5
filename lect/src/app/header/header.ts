import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Cart } from '../cart/cart';
import { LogIn } from '../log-in/log-in';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-header',
  imports: [RouterLink,RouterModule,Cart,LogIn,Contact,RouterOutlet],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}

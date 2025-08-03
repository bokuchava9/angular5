import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-parent',
  imports: [RouterLink, RouterOutlet,RouterModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {

}

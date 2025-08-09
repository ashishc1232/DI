import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {

  isLoggin = false

  checkLogin() {
    this.isLoggin = !this.isLoggin
  }

  lang = ["python", "Java", "Kotlin", "PHP", ".Net"]

  isValue = false;

  update() {
    this.isValue = !this.isValue
  }

color="red"
size=12

}

import { Component, inject } from '@angular/core';
import { UserServiceService } from '../../services/user-service.service';
import { User } from '../../services/backend-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dependency',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dependency.component.html',
  styleUrl: './dependency.component.css'
})
export class DependencyComponent {
  private userService = inject(UserServiceService);
  users: User[] = [];

  ngOnInit() {
    this.userService.fetchUsers().subscribe(data => {
      this.users = data;
    });
  }
}

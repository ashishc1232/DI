import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface User {
  id: number;
  name: string;
}
@Injectable({
  providedIn: 'root'
})
export class BackendServiceService {
private users: User[] = [
    { id: 1, name: 'Ravi' },
    { id: 2, name: 'Sneha' },
  ];

  getUsers(): Observable<User[]> {
    // Simulate network latency with `of`
    return of(this.users);
  }
}


import { Injectable } from '@angular/core';
import { BackendServiceService, User } from './backend-service.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

 
  constructor(private backend: BackendServiceService) {}

  fetchUsers(): Observable<User[]> {
    return this.backend.getUsers();
  }
 
 }
 
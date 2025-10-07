import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

   baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  register(userData: { email: string; password: string }) {
    return this.http.post(`${this.baseUrl}/register`, userData);
  }

  login(userData: { email: string; password: string }) {
    return this.http.post(`${this.baseUrl}/login`, userData);
  }
}

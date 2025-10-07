import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userData = { email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.userData).subscribe(
      (res: any) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['']);
      },
      err => alert(err.error.message || 'Login failed')
    );
  }

    register() {
    this.router.navigate(['register']);
  }

}



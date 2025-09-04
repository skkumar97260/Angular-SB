import { Component, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, HttpClientModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent {
  users = signal<User[]>([]);
  loading = signal(false);

  newName = signal('');
  newEmail = signal('');
  newPassword = signal('');

  constructor(private usersApi: UserService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.usersApi.getAll().subscribe({
      next: (res: any) => {
         console.log('Users API Response:', res?.result); 
        this.users.set(res.result);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  add() {
    if (!this.newName() || !this.newEmail() || !this.newPassword()) return;

    this.usersApi.create({
      username: this.newName(),
      email: this.newEmail(),
      password: this.newPassword()
    }).subscribe({
      next: () => {
        this.newName.set('');
        this.newEmail.set('');
        this.newPassword.set('');
        this.load();
      }
    });
  }

  remove(u: User) {
    if (!u.id) return;
    this.usersApi.delete(u.id).subscribe(() => this.load());
  }
}

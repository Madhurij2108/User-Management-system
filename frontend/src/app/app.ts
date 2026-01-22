import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('User Management System');
  private userService = inject(UserService);

  users = signal<any[]>([]);
  connectionStatus = signal<string>('Connecting...');

  // Form State
  userForm = {
    name: '',
    email: '',
    password: '', // Added password field as it's required by backend model
    role: 'User',
    status: true
  };
  isEditing = signal<boolean>(false);
  editingId = signal<string | null>(null);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.connectionStatus.set('Connected');
      },
      error: (err: any) => {
        console.error('Connection error:', err);
        this.connectionStatus.set('Connection Failed');
      }
    });
  }

  onSubmit() {
    if (this.isEditing()) {
      this.updateUser();
    } else {
      this.createUser();
    }
  }

  createUser() {
    this.userService.createUser(this.userForm).subscribe({
      next: () => {
        this.loadUsers();
        this.resetForm();
        alert('User added successfully!');
      },
      error: (err: any) => console.error('Error creating user:', err)
    });
  }

  updateUser() {
    if (!this.editingId()) return;
    this.userService.updateUser(this.editingId()!, this.userForm).subscribe({
      next: () => {
        this.loadUsers();
        this.resetForm();
        alert('User updated successfully!');
      },
      error: (err: any) => console.error('Error updating user:', err)
    });
  }

  onEdit(user: any) {
    this.isEditing.set(true);
    this.editingId.set(user._id);
    this.userForm = {
      name: user.name,
      email: user.email,
      password: user.password, // Ideally shouldn't show password, but for simplicity
      role: user.role,
      status: user.status
    };
  }

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.loadUsers();
          alert('User deleted successfully!');
        },
        error: (err: any) => console.error('Error deleting user:', err)
      });
    }
  }

  resetForm() {
    this.isEditing.set(false);
    this.editingId.set(null);
    this.userForm = {
      name: '',
      email: '',
      password: '',
      role: 'User',
      status: true
    };
  }
}

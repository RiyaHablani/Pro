import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  login(email: string, password: string): Observable<boolean> {
    // Simple mock authentication
    if (email === 'nathan.william@deloitte.com' && password === 'password') {
      const user: User = {
        id: 1,
        username: 'nathan.william',
        email: 'nathan.william@deloitte.com',
        password: 'password',
        fullName: 'Nathan William',
        track: 'Software Engineer',
        avatarUrl: 'https://i.pravatar.cc/150?u=nathan.william',
        joinDate: new Date().toISOString(),
        role: 'Admin',
        bio: 'Administrator user',
        location: 'New York, USA'
      };
      
      // Don't store password in current user session
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      this.currentUserSubject.next(userWithoutPassword as User);
      return of(true);
    }
    return of(false);
  }

  signup(userData: Partial<User>): Observable<boolean> {
    // Simple mock signup
    const newUser: User = {
      id: Math.floor(Math.random() * 1000) + 1,
      username: userData.username || 'user',
      email: userData.email || 'user@example.com',
      password: userData.password || 'password123',
      fullName: userData.fullName || userData.username || 'New User',
      track: null,
      avatarUrl: `https://i.pravatar.cc/150?u=${userData.username || 'user'}`,
      joinDate: new Date().toISOString(),
      role: 'Learner',
      bio: null,
      location: null
    };

    // Log in the new user
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    this.currentUserSubject.next(userWithoutPassword as User);
    
    return of(true);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isUsernameTaken(username: string): boolean {
    // Simple mock check - always return false for demo
    return false;
  }

  isEmailTaken(email: string): boolean {
    // Simple mock check - always return false for demo
    return false;
  }
}

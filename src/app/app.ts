import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TestService } from './testservice';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('week5testing');

   firstName: string = '';
  lastName: string = '';
  displayName: string = '';

  constructor(private testService: TestService) {}

  onSubmit(): void {
    this.displayName = this.testService.fullName(this.firstName, this.lastName);
  }
}

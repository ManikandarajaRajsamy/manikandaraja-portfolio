import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

function noWhitespaceValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = (control.value ?? '').toString().trim();
  return value.length === 0 ? { whitespace: true } : null;
}

@Component({
  selector: 'app-interview-answer',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './interview-answer.html',
  styleUrl: './interview-answer.scss',
})
export class InterviewAnswer {
  private fb = inject(FormBuilder);

  loading = false;
  generatedAnswer = '';
  copied = false;
  submitted = false;

  readonly sampleQuestions = [
    'What is RxJS and where have you used it?',
    'Explain NgRx with a real-time example.',
    'What are Angular lifecycle hooks?',
    'How do you handle API errors in Angular?',
    'What is lazy loading in Angular?',
  ];

  readonly form = this.fb.group({
    question: [
      '',
      [Validators.required, Validators.minLength(10), noWhitespaceValidator],
    ],
  });

  get questionControl(): AbstractControl | null {
    return this.form.get('question');
  }

  get showError(): boolean {
    const control = this.questionControl;
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  useSample(question: string): void {
    this.form.patchValue({ question });
    this.form.get('question')?.markAsTouched();
  }

  generate(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const question = (this.form.value.question ?? '').trim().toLowerCase();

    this.generatedAnswer = this.buildAnswer(question);
    this.copied = false;
  }
  clear(): void {
    this.form.reset({ question: '' });
    this.generatedAnswer = '';
    this.submitted = false;
    this.copied = false;
  }

  async copy(): Promise<void> {
    if (!this.generatedAnswer) return;

    await navigator.clipboard.writeText(this.generatedAnswer);
    this.copied = true;

    setTimeout(() => (this.copied = false), 1500);
  }

  private buildAnswer(question: string): string {
    if (question.includes('rxjs')) {
      return `RxJS is a reactive programming library used in Angular to handle asynchronous data using Observables. It helps manage API calls, user events, and real-time data streams efficiently. 

In my projects, I use operators like switchMap, map, and catchError to handle async operations cleanly.

For example, in a search feature, switchMap helps cancel previous API calls and process only the latest request, improving performance.`;
    }

    if (question.includes('ngrx')) {
      return `NgRx is a state management library used in Angular applications to manage data in a centralized and predictable way.

It works using Store, Actions, Reducers, Effects, and Selectors.

For example, in a dashboard, user data and permissions can be stored in NgRx so multiple components can access consistent data without passing it manually.`;
    }

    if (question.includes('lifecycle')) {
      return `Angular lifecycle hooks allow us to execute logic at different stages of a component’s life.

Common hooks include ngOnInit, ngOnChanges, ngAfterViewInit, and ngOnDestroy.

I typically use ngOnInit for API calls and ngOnDestroy for unsubscribing from Observables to avoid memory leaks.`;
    }

    if (question.includes('lazy loading')) {
      return `Lazy loading in Angular is used to load modules only when they are needed instead of loading everything at startup.

This improves initial load time and performance.

For example, admin or reports modules can be loaded only when the user navigates to those routes.`;
    }

    if (question.includes('api') && question.includes('error')) {
      return `In Angular, API errors are handled using HttpClient along with RxJS operators like catchError.

I usually handle errors by showing user-friendly messages and keeping the UI stable.

For example, if an API fails, I show a retry option instead of breaking the entire page.`;
    }

    return `We couldn't generate an answer for this question. Please try asking a different technical question related to Angular, RxJS, or NgRx.`;
  }
}
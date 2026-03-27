import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

type SummaryMode = 'short' | 'medium' | 'bullets';

function noWhitespaceValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = (control.value ?? '').toString().trim();
  return value.length === 0 ? { whitespace: true } : null;
}

@Component({
  selector: 'app-summary-generator',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './summary-generator.html',
  styleUrl: './summary-generator.scss',
})
export class SummaryGenerator {
  private fb = inject(FormBuilder);

  summaryResult = '';
  copied = false;
  submitted = false;

  readonly sampleInputs = [
    'Angular is a frontend framework developed by Google. It is used to build single page applications using components, services, routing, dependency injection, and reactive programming concepts.',
    'RxJS is a reactive programming library used in Angular to manage asynchronous data streams. It helps handle API calls, user events, and real-time updates using Observables and operators.',
    'NgRx is a state management library in Angular. It is useful when multiple components need to share the same state in a predictable and centralized way.',
    'Lazy loading in Angular is used to load feature modules only when required. This helps reduce the initial bundle size and improves application startup performance.',
  ];

  readonly modes: { label: string; value: SummaryMode }[] = [
    { label: 'Short Summary', value: 'short' },
    { label: 'Medium Summary', value: 'medium' },
    { label: 'Bullet Summary', value: 'bullets' },
  ];

  readonly form = this.fb.group({
    inputText: [
      '',
      [Validators.required, Validators.minLength(30), noWhitespaceValidator],
    ],
    mode: ['short' as SummaryMode, Validators.required],
  });

  get inputControl(): AbstractControl | null {
    return this.form.get('inputText');
  }

  get showError(): boolean {
    const control = this.inputControl;
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  useSample(text: string): void {
    this.form.patchValue({ inputText: text });
    this.form.get('inputText')?.markAsTouched();
    this.summaryResult = '';
    this.copied = false;
  }

  generateSummary(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const inputText = (this.form.value.inputText ?? '').trim();
    const mode = (this.form.value.mode ?? 'short') as SummaryMode;

    this.summaryResult = this.summarize(inputText, mode);
    this.copied = false;
  }

  clear(): void {
    this.form.reset({
      inputText: '',
      mode: 'short',
    });
    this.summaryResult = '';
    this.submitted = false;
    this.copied = false;
  }

  async copy(): Promise<void> {
    if (!this.summaryResult) return;

    try {
      await navigator.clipboard.writeText(this.summaryResult);
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    } catch (error) {
      console.error('Copy failed', error);
    }
  }

  private summarize(text: string, mode: SummaryMode): string {
    const cleaned = text.replace(/\s+/g, ' ').trim();
    const sentences = cleaned
      .split(/(?<=[.!?])\s+/)
      .map((sentence) => sentence.trim())
      .filter(Boolean);

    if (!sentences.length) {
      return 'Summary is not available for the given text.';
    }

    switch (mode) {
      case 'short':
        return sentences.slice(0, 1).join(' ');

      case 'medium':
        return sentences.slice(0, Math.min(2, sentences.length)).join(' ');

      case 'bullets':
        return sentences
          .slice(0, Math.min(4, sentences.length))
          .map((sentence) => `• ${sentence}`)
          .join('\n');

      default:
        return sentences.slice(0, 1).join(' ');
    }
  }
}
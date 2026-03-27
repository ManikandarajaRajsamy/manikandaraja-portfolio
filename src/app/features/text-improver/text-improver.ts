import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

type ImproveMode =
  | 'professional'
  | 'interview'
  | 'grammar'
  | 'concise'
  | 'confident';

function noWhitespaceValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = (control.value ?? '').toString().trim();
  return value.length === 0 ? { whitespace: true } : null;
}

@Component({
  selector: 'app-text-improver',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './text-improver.html',
  styleUrl: './text-improver.scss',
})
export class TextImprover {
  private fb = inject(FormBuilder);

  improvedText = '';
  copied = false;
  submitted = false;

  readonly modes: { label: string; value: ImproveMode }[] = [
    { label: 'Interview Ready', value: 'interview' },
    { label: 'Professional', value: 'professional' },
    { label: 'Grammar Fix', value: 'grammar' },
    { label: 'Concise', value: 'concise' },
    { label: 'Confident', value: 'confident' },
  ];

  readonly sampleInputs = [
    'i have experience in angular and i am working in accenture.',
    'i want to switch my job for better growth and salary.',
    'i built reusable components and handled api integration.',
    'i am a good team player and i can learn quickly.',
    'i worked in angular project and fixed bugs and developed features.',
  ];

  readonly form = this.fb.group({
    inputText: [
      '',
      [Validators.required, Validators.minLength(15), noWhitespaceValidator],
    ],
    mode: ['interview' as ImproveMode, Validators.required],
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
    this.improvedText = '';
    this.copied = false;
  }

  improveText(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const inputText = (this.form.value.inputText ?? '').trim();
    const mode = (this.form.value.mode ?? 'interview') as ImproveMode;

    this.improvedText = this.transformText(inputText, mode);
    this.copied = false;
  }

  clear(): void {
    this.form.reset({
      inputText: '',
      mode: 'interview',
    });
    this.improvedText = '';
    this.submitted = false;
    this.copied = false;
  }

  async copy(): Promise<void> {
    if (!this.improvedText) return;

    try {
      await navigator.clipboard.writeText(this.improvedText);
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    } catch (error) {
      console.error('Copy failed', error);
    }
  }

  private transformText(text: string, mode: ImproveMode): string {
    const cleanText = this.normalizeSentence(text);

    switch (mode) {
      case 'professional':
        return this.makeProfessional(cleanText);
      case 'grammar':
        return this.makeGrammarBetter(cleanText);
      case 'concise':
        return this.makeConcise(cleanText);
      case 'confident':
        return this.makeConfident(cleanText);
      case 'interview':
      default:
        return this.makeInterviewReady(cleanText);
    }
  }

  private makeProfessional(text: string): string {
    return `I have hands-on experience in ${this.lowercaseFirst(text)} I focus on delivering clean, scalable, and user-friendly solutions while maintaining good code quality and overall application performance.`;
  }

  private makeGrammarBetter(text: string): string {
    return text;
  }

  private makeConcise(text: string): string {
    const concise = `I have experience in ${this.lowercaseFirst(text)}`;
    return concise.length <= 140
      ? concise
      : `${concise.slice(0, 140).trimEnd()}...`;
  }

  private makeConfident(text: string): string {
    return `I have strong experience in ${this.lowercaseFirst(text)} I am confident in handling development tasks, solving issues efficiently, and contributing effectively to the team.`;
  }

  private makeInterviewReady(text: string): string {
    return `I have practical experience in ${this.lowercaseFirst(text)} In my work, I focus on understanding requirements clearly, building clean solutions, and delivering user-friendly results. This experience has helped me improve both my technical skills and my confidence in handling real project responsibilities.`;
  }

  private normalizeSentence(text: string): string {
    const cleaned = text
      .replace(/\s+/g, ' ')
      .replace(/\bi\b/g, 'I')
      .replace(/\bapi\b/gi, 'API')
      .trim();

    if (!cleaned) return '';

    const firstUpper =
      cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();

    return /[.!?]$/.test(firstUpper) ? firstUpper : `${firstUpper}.`;
  }

  private lowercaseFirst(text: string): string {
    if (!text) return '';
    return text.charAt(0).toLowerCase() + text.slice(1);
  }
}
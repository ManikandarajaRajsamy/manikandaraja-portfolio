import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { JsonPipe } from '@angular/common';

type FieldType = 'text' | 'email' | 'number' | 'select' | 'textarea';

interface DynamicField {
  id: number;
  label: string;
  key: string;
  type: FieldType;
  placeholder: string;
  required: boolean;
  minLength?: number | null;
  options?: string[];
}

@Component({
  selector: 'app-dynamic-form-builder',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './dynamic-form-builder.html',
  styleUrl: './dynamic-form-builder.scss',
})
export class DynamicFormBuilder {
  private fb = inject(FormBuilder);

  nextId = 4;
  submitted = false;
  formSubmitted = false;
  formOutput: Record<string, unknown> | null = null;

  availableFieldTypes: FieldType[] = [
    'text',
    'email',
    'number',
    'select',
    'textarea',
  ];

  fieldBuilderForm = this.fb.group({
    label: ['', [Validators.required, Validators.minLength(2)]],
    key: ['', [Validators.required, Validators.minLength(2)]],
    type: ['text' as FieldType, Validators.required],
    placeholder: [''],
    required: [true],
    minLength: [null as number | null],
    options: [''],
  });

  fields: DynamicField[] = [
    {
      id: 1,
      label: 'Full Name',
      key: 'fullName',
      type: 'text',
      placeholder: 'Enter full name',
      required: true,
      minLength: 3,
    },
    {
      id: 2,
      label: 'Email Address',
      key: 'email',
      type: 'email',
      placeholder: 'Enter email address',
      required: true,
    },
    {
      id: 3,
      label: 'Role',
      key: 'role',
      type: 'select',
      placeholder: '',
      required: true,
      options: ['Frontend Developer', 'Angular Developer', 'UI Engineer'],
    },
  ];

  previewForm: FormGroup = this.fb.group({});

  ngOnInit(): void {
    this.rebuildPreviewForm();
  }

  get builderControls() {
    return this.fieldBuilderForm.controls;
  }

  get needsOptions(): boolean {
    return this.fieldBuilderForm.value.type === 'select';
  }

  addField(): void {
    this.submitted = true;

    if (this.fieldBuilderForm.invalid) {
      this.fieldBuilderForm.markAllAsTouched();
      return;
    }

    const raw = this.fieldBuilderForm.getRawValue();
    const normalizedKey = this.normalizeKey(raw.key || '');

    if (!normalizedKey) {
      return;
    }

    const duplicateKey = this.fields.some((field) => field.key === normalizedKey);
    if (duplicateKey) {
      this.fieldBuilderForm.get('key')?.setErrors({ duplicate: true });
      return;
    }

    const newField: DynamicField = {
      id: this.nextId++,
      label: (raw.label || '').trim(),
      key: normalizedKey,
      type: raw.type || 'text',
      placeholder: (raw.placeholder || '').trim(),
      required: !!raw.required,
      minLength: raw.minLength ?? null,
      options:
        raw.type === 'select'
          ? (raw.options || '')
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean)
          : undefined,
    };

    this.fields = [...this.fields, newField];
    this.rebuildPreviewForm();
    this.resetBuilderForm();
  }

  removeField(id: number): void {
    this.fields = this.fields.filter((field) => field.id !== id);
    this.rebuildPreviewForm();
    this.formOutput = null;
    this.formSubmitted = false;
  }

  submitPreviewForm(): void {
    this.formSubmitted = true;

    if (this.previewForm.invalid) {
      this.previewForm.markAllAsTouched();
      return;
    }

    this.formOutput = this.previewForm.getRawValue();
  }

  resetPreviewForm(): void {
    this.previewForm.reset();
    this.formOutput = null;
    this.formSubmitted = false;
  }

  private rebuildPreviewForm(): void {
    const group: Record<string, FormControl> = {};

    for (const field of this.fields) {
      const validators = [];

      if (field.required) {
        validators.push(Validators.required);
      }

      if (field.minLength && field.type !== 'number') {
        validators.push(Validators.minLength(field.minLength));
      }

      if (field.type === 'email') {
        validators.push(Validators.email);
      }

      group[field.key] = new FormControl('', validators);
    }

    this.previewForm = this.fb.group(group);
  }

  private resetBuilderForm(): void {
    this.fieldBuilderForm.reset({
      label: '',
      key: '',
      type: 'text',
      placeholder: '',
      required: true,
      minLength: null,
      options: '',
    });

    this.submitted = false;
  }

  private normalizeKey(value: string): string {
    return value
      .trim()
      .replace(/\s+/g, ' ')
      .split(' ')
      .map((part, index) =>
        index === 0
          ? part.toLowerCase()
          : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
      )
      .join('')
      .replace(/[^a-zA-Z0-9]/g, '');
  }

  showFieldError(key: string): boolean {
    const control = this.previewForm.get(key);
    return !!control && control.invalid && (control.touched || this.formSubmitted);
  }

  trackByFieldId(_: number, field: DynamicField): number {
    return field.id;
  }
}
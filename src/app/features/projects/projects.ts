import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  route: string;
  status: string;
};

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projects: Project[] = [
  // ⭐ REAL PROJECTS
  {
    id: 'interview-answer',
    title: 'AI Interview Answer Generator',
    subtitle: 'Angular-based interview preparation tool',
    description:
      'A smart Angular application that helps users generate structured interview answers for technical questions.',
    features: [
      'Generate interview-ready answers',
      'Improves answer clarity',
      'Helps in interview preparation',
    ],
    techStack: ['Angular', 'TypeScript', 'Reactive Forms', 'SCSS'],
    route: '/interview-answer',
    status: 'Built',
  },
  {
    id: 'text-improver',
    title: 'Text Improver',
    subtitle: 'Answer enhancement and polishing tool',
    description:
      'Improves raw text into cleaner, more professional, and interview-friendly content.',
    features: [
      'Grammar and readability improvement',
      'Professional answer transformation',
      'Useful for resume and interview preparation',
    ],
    techStack: ['Angular', 'TypeScript', 'Forms', 'SCSS'],
    route: '/text-improver',
    status: 'Built',
  },

  // ⭐ FRONTEND-ONLY PROJECTS
  {
    id: 'summary-generator',
    title: 'Summary Generator',
    subtitle: 'Text summarization tool',
    description:
      'Converts long text into short and easy-to-understand summaries for quick learning and revision.',
    features: [
      'Summarizes long content',
      'Improves readability',
      'Helps in quick revision',
    ],
    techStack: ['Angular', 'TypeScript', 'Forms'],
    route: '/summary-generator',
    status: 'Demo',
  },
  {
    id: 'dynamic-form-builder',
    title: 'Dynamic Form Builder',
    subtitle: 'Advanced form generation UI',
    description:
      'Builds dynamic forms with configurable fields and validations using Angular reactive forms.',
    features: [
      'Dynamic field generation',
      'Custom validations',
      'Reusable form components',
    ],
    techStack: ['Angular', 'Reactive Forms', 'TypeScript'],
    route: '/dynamic-form-builder',
    status: 'Demo',
  },
  {
    id: 'kanban-board',
    title: 'Kanban Task Board',
    subtitle: 'Task management UI',
    description:
      'A drag-and-drop task management board for organizing tasks visually.',
    features: [
      'Task grouping (Todo, Doing, Done)',
      'Drag and drop UI',
      'Local state management',
    ],
    techStack: ['Angular', 'CDK DragDrop', 'TypeScript'],
    route: '/kanban-board',
    status: 'Demo',
  },
  {
    id: 'quiz-app',
    title: 'Quiz App',
    subtitle: 'Interactive MCQ system',
    description:
      'An interactive quiz application with score tracking and navigation.',
    features: [
      'Multiple questions',
      'Score calculation',
      'Navigation between questions',
    ],
    techStack: ['Angular', 'TypeScript', 'Forms'],
    route: '/',
    status: 'Demo',
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder UI',
    subtitle: 'Live resume generator',
    description:
      'Creates a resume dynamically with real-time preview based on user input.',
    features: [
      'Live preview',
      'Dynamic sections',
      'Editable content',
    ],
    techStack: ['Angular', 'Forms', 'SCSS'],
    route: '/',
    status: 'Demo',
  },
  {
    id: 'concepts-explorer',
    title: 'Angular Concepts Explorer',
    subtitle: 'Learning and revision tool',
    description:
      'Displays Angular concepts with explanations for quick revision.',
    features: [
      'Expandable topics',
      'Search/filter functionality',
      'Clean UI for learning',
    ],
    techStack: ['Angular', 'TypeScript'],
    route: '/',
    status: 'Demo',
  },
  {
    id: 'theme-dashboard',
    title: 'Theme Switcher Dashboard',
    subtitle: 'UI customization tool',
    description:
      'A dashboard that allows users to switch themes and customize UI settings.',
    features: [
      'Dark/light mode',
      'Theme switching',
      'UI state management',
    ],
    techStack: ['Angular', 'Signals', 'SCSS'],
    route: '/',
    status: 'Demo',
  },
  {
    id: 'form-validation',
    title: 'Form Validation Playground',
    subtitle: 'Validation demo app',
    description:
      'Demonstrates various Angular form validations with real-time feedback.',
    features: [
      'Reactive forms',
      'Custom validators',
      'Error handling UI',
    ],
    techStack: ['Angular', 'Reactive Forms'],
    route: '/',
    status: 'Demo',
  },
];
}
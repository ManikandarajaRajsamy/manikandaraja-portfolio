import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  highlights = [
    {
      value: '3.5+',
      label: 'Years of Angular Experience',
      description: 'Hands-on experience building enterprise front-end applications.',
    },
    {
      value: '175+',
      label: 'User Stories Delivered',
      description: 'Feature development, bug fixes, UI enhancements, and performance work.',
    },
    {
      value: '3',
      label: 'Enterprise Applications',
      description: 'Worked across multiple business applications and internal platforms.',
    },
    {
      value: 'End-to-End',
      label: 'Frontend Ownership',
      description: 'From UI development to API integration and reusable component design.',
    },
  ];

  skillCategories = [
    {
      title: 'Frontend Development',
      icon: '💻',
      description:
        'Strong foundation in modern front-end development with focus on scalable UI architecture.',
      items: [
        'Angular',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3',
        'SCSS',
        'Responsive Design',
        'Reusable Component Development',
      ],
    },
    {
      title: 'Angular Ecosystem',
      icon: '🅰️',
      description:
        'Practical experience with Angular core concepts and enterprise application structure.',
      items: [
        'Standalone Components',
        'Angular Routing',
        'Angular Material',
        'Reactive Forms',
        'Template-Driven Forms',
        'Custom Directives',
        'Pipes',
        'Lazy Loading',
      ],
    },
    {
      title: 'State & Reactive Programming',
      icon: '⚡',
      description:
        'Comfortable handling asynchronous data flow, reactive patterns, and centralized state.',
      items: [
        'RxJS',
        'Observables',
        'Subjects / BehaviorSubject',
        'switchMap',
        'map',
        'filter',
        'tap',
        'catchError',
        'NgRx',
        'Store',
        'Actions',
        'Reducers',
        'Selectors',
        'Effects',
      ],
    },
    {
      title: 'API & Application Integration',
      icon: '🔗',
      description:
        'Experience integrating frontend applications with backend services and business APIs.',
      items: [
        'REST API Integration',
        'HttpClient',
        'GET / POST / PUT / DELETE',
        'Error Handling',
        'Loading States',
        'Response Mapping',
        'Form Submission Flows',
        'Backend Coordination',
      ],
    },
    {
      title: 'Architecture & Performance',
      icon: '🏗️',
      description:
        'Focused on building maintainable applications with clean code and better UI performance.',
      items: [
        'Component Architecture',
        'Code Reusability',
        'Modular Structure',
        'Performance Optimization',
        'Clean UI Patterns',
        'Scalable Folder Structure',
        'Maintainable Code',
        'Enterprise UI Development',
      ],
    },
    {
      title: 'Tools & Workflow',
      icon: '🛠️',
      description:
        'Used regularly in day-to-day development, debugging, delivery, and collaboration.',
      items: [
        'Git',
        'GitHub',
        'Azure DevOps',
        'VS Code',
        'Postman',
        'Chrome DevTools',
        'Jira',
        'Agile / Scrum',
      ],
    },
  ];

  strengths = [
    'Building reusable Angular components for scalable UI development',
    'Integrating APIs and handling asynchronous data cleanly using RxJS',
    'Managing state effectively in enterprise applications using NgRx',
    'Turning business requirements and design screens into working applications',
    'Creating responsive and user-friendly interfaces',
    'Improving maintainability and performance of existing applications',
  ];

  workflowSteps = [
    {
      title: 'Understand Requirement',
      description:
        'Analyze business requirement, UI expectation, and technical feasibility.',
    },
    {
      title: 'Build UI',
      description:
        'Convert design into clean, responsive Angular components with reusable structure.',
    },
    {
      title: 'Integrate APIs',
      description:
        'Connect frontend with backend services, payloads, and API responses.',
    },
    {
      title: 'Manage Data Flow',
      description:
        'Use RxJS and NgRx where needed for scalable and predictable state handling.',
    },
    {
      title: 'Test & Improve',
      description:
        'Fix issues, refine performance, and improve user experience before delivery.',
    },
  ];
}
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  overview = {
    role: 'Custom Software Engineering Analyst',
    company: 'Accenture',
    period: '2022 - Present',
    summary:
      'Working on enterprise-grade Angular applications with strong focus on reusable UI development, REST API integration, reactive programming, AI-powered modules, performance improvement, and user experience enhancement.',
  };

  stats = [
    { value: '3.5+', label: 'Years Experience' },
    { value: '175+', label: 'User Stories Delivered' },
    { value: '3', label: 'Major Project Areas' },
  ];

  achievements = [
    'Designed, developed, and enhanced enterprise productivity web applications using Angular and TypeScript.',
    'Delivered 175+ user stories, feature enhancements, and defect fixes improving usability, performance, and stability.',
    'Created reusable Angular components and interactive UI features for content management, user access, and template workflows.',
    'Integrated Microsoft Teams, SharePoint, and GPT-based GenAI modules to improve collaboration and automation.',
    'Worked on AI-driven modules enabling automated content generation, insights, and visualization features.',
    'Collaborated with QA and backend teams for defect analysis, UAT validation, and regression testing across multiple releases.',
    'Mentored junior developers on Angular standards, reusable component design, and observables.',
    'Contributed to modernization of enterprise workspace platforms, improving efficiency and user experience.',
    'Reduced UI regression defects and improved application stability across multiple release cycles.',
    'Recognized for delivering high-quality releases with strong focus on performance and usability.',
  ];

  projectExperience = [
    {
      title: 'Digital Workspace Application',
      period: '2023 - 2024',
      description:
        'Enterprise workspace platform focused on productivity, structured workflows, and user-friendly access management.',
      points: [
        'Enhanced modules for workspace creation, user access, and reference templates.',
        'Developed AI-assisted presentation features using GPT-based models.',
        'Improved navigation, accessibility, and responsiveness across browsers.',
      ],
    },
    {
      title: 'GenAI Application',
      period: '2024 - 2025',
      description:
        'AI-driven platform focused on prompt-based workflows, analytics, and content generation improvements.',
      points: [
        'Enhanced Prompt Library, Insights Generator, and Chart Builder modules.',
        'Fixed chat and history retention issues and improved AI prompt performance.',
        'Integrated GenAI Console for seamless AI-based content generation and analytics.',
      ],
    },
    {
      title: 'Workbench Application',
      period: 'Apr 2025 - Sep 2025',
      description:
        'Document and template-focused enterprise module with collaboration and asset mapping workflows.',
      points: [
        'Developed modules for templates, deliverables, and document asset mapping.',
        'Integrated Microsoft Teams and SharePoint APIs for file synchronization.',
        'Enhanced validation flows, upload logic, and configuration management.',
      ],
    },
  ];

  impactAreas = [
    'Angular Development',
    'Reusable Components',
    'REST API Integration',
    'RxJS',
    'Performance Improvement',
    'AI / GenAI Features',
    'Accessibility',
    'Cross-team Collaboration',
    'Regression Reduction',
    'UI Stability',
  ];
}
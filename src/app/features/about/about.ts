import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  strengths = [
    'Building reusable and scalable Angular components',
    'Integrating REST APIs and handling asynchronous data with RxJS',
    'Managing application state using NgRx',
    'Creating responsive UI with clean user experience',
  ];

  summaryPoints = [
    {
      title: 'Experience',
      value: '3.5+ Years',
      description: 'Hands-on experience in Angular front-end development.',
    },
    {
      title: 'Company',
      value: 'Accenture',
      description: 'Working as a Custom Software Engineering Analyst.',
    },
    {
      title: 'Focus',
      value: 'Enterprise Apps',
      description: 'Worked on UI features, enhancements, and business solutions.',
    },
  ];
}
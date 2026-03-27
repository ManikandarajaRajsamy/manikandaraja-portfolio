import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  highlights = [
    'Angular Developer with 3.5+ years of experience',
    'Strong in TypeScript, RxJS, NgRx, REST API integration',
    'Built reusable UI components and enterprise features',
    'Worked on AI / GenAI-based application enhancements',
  ];

  skills = [
    'Angular',
    'TypeScript',
    'JavaScript',
    'RxJS',
    'NgRx',
    'SCSS',
    'Angular Material',
    'REST APIs',
  ];
}
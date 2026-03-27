import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./features/home/home').then((m) => m.Home),
    },
    {
        path: 'about',
        loadComponent: () =>
            import('./features/about/about').then((m) => m.About),
    },
    {
        path: 'skills',
        loadComponent: () =>
            import('./features/skills/skills').then((m) => m.Skills),
    },
    {
        path: 'experience',
        loadComponent: () =>
            import('./features/experience/experience').then((m) => m.Experience),
    },
    {
        path: 'projects',
        loadComponent: () =>
            import('./features/projects/projects').then((m) => m.Projects),
    },
    {
        path: 'contact',
        loadComponent: () =>
            import('./features/contact/contact').then((m) => m.Contact),
    },
    {
        path: 'interview-answer',
        loadComponent: () =>
            import('./features/interview-answer/interview-answer').then((m) => m.InterviewAnswer),
    },
    {
        path: 'text-improver',
        loadComponent: () =>
            import('./features/text-improver/text-improver').then(
                (m) => m.TextImprover
            ),
    },
    {
        path: 'summary-generator',
        loadComponent: () =>
            import('./features/summary-generator/summary-generator').then(
                (m) => m.SummaryGenerator
            ),
    },
    {
        path: 'dynamic-form-builder',
        loadComponent: () =>
            import('./features/dynamic-form-builder/dynamic-form-builder').then(
                (m) => m.DynamicFormBuilder
            ),
    },
    {
        path: 'kanban-board',
        loadComponent: () =>
            import('./features/kanban-board/kanban-board').then(
                (m) => m.KanbanBoard
            ),
    },
    {
        path: '**',
        redirectTo: '',
    },
];
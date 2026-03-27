import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewAnswer } from './interview-answer';

describe('InterviewAnswer', () => {
  let component: InterviewAnswer;
  let fixture: ComponentFixture<InterviewAnswer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewAnswer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviewAnswer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextImprover } from './text-improver';

describe('TextImprover', () => {
  let component: TextImprover;
  let fixture: ComponentFixture<TextImprover>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextImprover]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextImprover);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

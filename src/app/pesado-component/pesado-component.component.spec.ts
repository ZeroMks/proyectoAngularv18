import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PesadoComponentComponent } from './pesado-component.component';

describe('PesadoComponentComponent', () => {
  let component: PesadoComponentComponent;
  let fixture: ComponentFixture<PesadoComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PesadoComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PesadoComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

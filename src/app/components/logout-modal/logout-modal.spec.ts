import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LogoutModal } from './logout-modal';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('LogoutModal', () => {
  let component: LogoutModal;
  let fixture: ComponentFixture<LogoutModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogoutModal],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(LogoutModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

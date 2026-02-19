import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { TestService } from './testservice';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { vi } from 'vitest';


describe('App', () => {
  let component: App;
  let testService: TestService;
  let fixture: ComponentFixture<App> ;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    testService = TestBed.inject(TestService);
    fixture.detectChanges();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

    it('should call the service fullName() when Submit button is clicked', () => {
    const fullNameSpy = vi.spyOn(testService, 'fullName');

    component.firstName = 'Jane';
    component.lastName = 'Smith';

    const button = fixture.debugElement.query(By.css('button'));
    button.nativeElement.click();

    expect(fullNameSpy).toHaveBeenCalledWith('Jane', 'Smith');
  });

  it('should display "lastname, firstname" in the p element after clicking Submit', () => {
    component.firstName = 'Jane';
    component.lastName = 'Smith';

    const button = fixture.debugElement.query(By.css('button'));
    button.nativeElement.click();
    fixture.detectChanges();

    const pElement = fixture.debugElement.query(By.css('p#display-name'));
    expect(pElement.nativeElement.textContent.trim()).toBe('Smith, Jane');
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, week5testing');
  });
});

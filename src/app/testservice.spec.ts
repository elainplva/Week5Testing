import { TestBed } from '@angular/core/testing';

import { TestService } from './testservice';

describe('TestService', () => {
  let service: TestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return "lastname, firstname" format', () => {
    const result = service.fullName('John', 'Doe');
    expect(result).toBe('Doe, John');
  });

  it('should handle different names and return "lastname, firstname"', () => {
    const result = service.fullName('Alice', 'Smith');
    expect(result).toBe('Smith, Alice');
  });

  it('should return the number when it is greater than zero', () => {
    const result = service.compute(5);
    expect(result).toBe(5);
  });

  it('should return zero when the number is less than zero', () => {
    const result = service.compute(-3);
    expect(result).toBe(0);
  });

  it('should return zero when the number is exactly zero', () => {
    const result = service.compute(0);
    expect(result).toBe(0);
  });
});

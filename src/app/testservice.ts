import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestService {

 
  fullName(firstname: string, lastname: string): string {
    return `${lastname}, ${firstname}`;
  }

 
  compute(num: number): number {
    if (num > 0) {
      return num;
    } else {
      return 0;
    }
  }
}
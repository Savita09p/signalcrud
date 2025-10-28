import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Istudent } from './model/std';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
//   private BASE_URL =`https://signals-6fbb9-default-rtdb.asia-southeast1.firebasedatabase.app/student.json`;

//   constructor(
//     private http : HttpClient
//   ) { }

//   getAllStudents() : Observable<Istudent[]>{
//     return this.http.get<Istudent[]>(this.BASE_URL)
//   }

//   getstdId (id : number): Observable<Istudent>{
//     return this.http.get<Istudent>(`${this.BASE_URL}${id}`)
//   }

//   create(student: any): Observable<any> {
//     return this.http.post<any>(this.BASE_URL, student);
//   }

//   update(student: Istudent): Observable<Istudent> {
//     return this.http.put<Istudent>(`${this.BASE_URL}/${student.id}`, student);
//   }

//   delete(id: number): Observable<any> {
//     return this.http.delete(`${this.BASE_URL}/${id}`);
//   }
}

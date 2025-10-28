import { Component, computed, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { StudentService } from '../../student.service';
import { Istudent } from '../../model/std';

@Component({
  selector: 'app-std',
  templateUrl: './std.component.html',
  styleUrl: './std.component.css'
})
export class StdComponent implements OnInit {
  // students : Istudent[] = [];
  // constructor(
  //   private stdService : StudentService
  // ){ }

  ngOnInit(): void {
  //  let res= this.fetch();
  //   console.log(res)
  
  //writeble signals
  const count = signal(0);
  // console.log(count())  ans= 0

  //to update value of writble signal
  count.set(3);
  console.log(count()) // ans = 3

  //to modified current value using previous value
  count.update(value => value + 1);
  console.log(count()) // ans = 3 + 1 = 4

  // //computed signals
  // const count1 : WritableSignal<any> = signal(0);
  // const doubleCount : Signal<any> = computed(() => count1() * 2)
  // console.log(doubleCount)
  }

  
  

  // fetch(): void{
  //   this.stdService.getAllStudents().subscribe({
  //     next: (data) => this.students = data,
  //     // console.log(data)
  //     error: (err) => console.error('Error loading users', err)
  //   });
  // }
}

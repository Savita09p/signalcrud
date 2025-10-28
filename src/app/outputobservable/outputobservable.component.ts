import { Component, EventEmitter, Output } from '@angular/core';
import { outputFromObservable, outputToObservable } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-outputobservable',
  templateUrl: './outputobservable.component.html',
  styleUrl: './outputobservable.component.css'
})
export class OutputobservableComponent {
// output from observable  and output to observable
// @Output() nameChange = new EventEmitter<string>()
// nameChange$ = new Observable(observer => {
//   let counter = 1;
//   setInterval(()=>{
//     this.nameChange.emit(`name changed - ${counter ++}`)
//     observer.next(`name changed - ${counter ++}`)// want to send that obeservble data as an output
//   },1000)
// });

// ngOnInit(){  // to get the vale we need to subscribe this value
//   this.nameChange$.subscribe()
// }

// // insted of obove we can use output from observable
// nameChange$ = new Observable<string>(observer => {
//   let counter = 1;
//   setInterval(()=>{
//     // this.nameChange.emit(`name changed - ${counter ++}`)
//     observer.next(`name changed - ${counter ++}`)
//   },1000)
// });
// nameChange = outputFromObservable(this.nameChange$)

// outputToObservable

nameChanged$ = new Observable<string>((observer)=>{
  let counter = 1;
  setInterval(()=>{
    observer.next(`name changed - ${counter ++}`);
  }, 1000)
});
nameChange = outputFromObservable(this.nameChanged$)
}
// any observable want to convert into output then we can use outputFromObservable
// outputToObservable - output can be coverted into the observable.
// 

// outputFromObservable means - we having observable of data and we want to send it as an output eventEmmiter tp parent componet then we are using , It is handi utility function
// outputToObservable  menas - example - we are having one component and this component is receiving  an devent emmiting data and we want to covert that event emmiting data into observable
// 

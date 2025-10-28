import { Component, effect, EffectRef, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval, Subscription, throwError } from 'rxjs';
// import {toSignal} from '@angular/core/rxjs-interop'

@Component({
  selector: 'app-rxjs',
  templateUrl: './rxjs.component.html',
  styleUrl: './rxjs.component.css'
})
export class RxjsComponent {
  // throwError observable
 errorMessage : string = '';
 observable = throwError(()=>new Error('An error occured!'))
 value = toSignal(this.observable
  // , {
  // initialValue : 'Loading....'
//  }
)
ngOnInit(){
  try {
    this.value();
  }catch (error : any){
    this.errorMessage = error.message;
  }
}


// manual subscription  and destroy
// counterObservable = interval(1000);
// private subscription !:Subscription;

// counter = toSignal(this.counterObservable, {
//   initialValue : 0,
//   manualCleanup : true
// });

// ngOnInit() {
//   this.subscription = this.counterObservable.subscribe();
// }

// ngOnDestroy(){
//   if(this.subscription){
//     this.subscription.unsubscribe(); // manually clean up the subcription.u 

//   }
// }


//  toSignal 
// counterObservable = interval(1000);
// private subscription !:Subscription

// counter = toSignal(this.counterObservable,{
//   initialValue : 0,
//   // manualCleanup: true,
// })


  // // rxjs - interop package;
  // count = signal(0);
  // private loggingEffect :  EffectRef;

  // constructor(){
  //   this.loggingEffect= effect(()=>{
  //   console.log(`The count is : ${this.count()}`)
  // },
  // { manualCleanup : true}
  // )
  // }

  // ngOnDestroy(){
  //   this.loggingEffect.destroy();
  // }
}

// rxjs - interop package
// toSignal : convert rxjs observable into the signal
// manual cleaup -- when component that uses toSignal is destroyed  we sue here manualCleanUp : true
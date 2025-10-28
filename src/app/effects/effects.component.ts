import { Component, computed, effect, Injector, runInInjectionContext, signal, untracked } from '@angular/core';
import { isEqual } from 'lodash';

@Component({
  selector: 'app-effects',
  templateUrl: './effects.component.html',
  styleUrl: './effects.component.css'
})
export class EffectsComponent {
// cleanUp function more example

count = signal(0);
constructor(){
  effect((onCleanUp) =>{
    const handleResize = () => {
      console.log('Window resized :', window.innerWidth, window.innerHeight)
    };
    window.addEventListener('resize', handleResize) // attach event listener

    onCleanUp(()=>{
      window.removeEventListener('resize', handleResize) // remove event listener when effect is destroyed
    })
  })
}

//  cleanup function
// count=signal(0);
//  constructor(){
//   effect((onCleanup)=>{
//     const timer = setInterval(()=>{
//       console.log("Interval effect execution" + this.count())
//     }, 1000);
//     onCleanup(()=>{
//      clearInterval(timer)
//     })
//   });
//  }

//  ngOnInit(){
  // setTimeout(()=>{

  // })
  // this.count.set(1);
//  }


  // untracked signals--
  // count=signal(0)
  // name = signal('savita');

  // constructor(){
  //   effect(()=>{
  //     console.log(`Count is ${this.count()} and name is ${untracked(this.name)}`)
  //   })
  // }

  // ngOnInit(){
  //   setTimeout(()=>{
  //     console.log('Count triggered')
  //     this.count.set(3)
  //   },3000);
  //   setTimeout(()=>{
  //     console.log('Name is triggered')
  //     this.name.set('Shivba')
  //   },6000)
  // }


  //base sigal

//   baseSignal = signal(['a','b','c']);
//   computedSignal = computed(() => {
//     console.log('computed signal')
//     return this.baseSignal()
//   },
//   {
//     equal : isEqual
//   }
// )

//   ngOnInt(){
//     setTimeout(()=>{
//       console.log('set time out creadted')
//       this.baseSignal.set(['a','b','c'])
//     },4000)
//   }
//  count = signal(0);
//equality function
//  data = signal(['test'], {equal : isEqual});

//  constructor(){
//   effect(()=>{
//     console.log('effect executed');
//     console.log(this.data())
//   })
//  }

//  ngOnInit(){
//   setTimeout(() => {
//    console.log('set time out executed');
//    this.data.set(['test'])
//   }, 4000)
//  }
//  loggingeffect = effect(()=>{
//   console.log(`The count is : ${this.count()}`)
//  })

//  constructor(){
//   effect(()=>{
//    console.log(`The count is : ${this.count()}`)
//  })
//  }

// constructor(private injector : Injector){

// }
//destroy effects
// private loggingEffect = effect (
//   () =>{
//     console.log(`The count is : ${this.count()}`)
//   },
//   {
//     manualCleanup : true
//   }
// );
//  ngOnDestroy(){
//   this.loggingEffect.destroy()
//  }

 // effect outside constructor
//  increment(){
  // runInInjectionContext(this.injector,() => {
  //   effect(()=>{
  //  console.log(`The count is : ${this.count()}`) // error a factory function, a field initializer, or a function used with `runInInjectionContext`
  //   })
  // },
   
// )
//   effect(()=>{
//    console.log(`The count is : ${this.count()}`) // error a factory function, a field initializer, or a function used with `runInInjectionContext`
//     },
//     { injector : this.injector}
//   )
   
//  }
}


// where the injection contact is available there only we can creat an effcet so we need to creat that inside the construtor.
// which look the signal value inside constructor
// by using class property name we can creat effect outside constrctor
// using effect outside constructor 
// angular automatically destroy the effects when component service related to it is destroy

//ng sigle equality function === how signal ditected the changes 
// ng signal chek the vlue using === 
// error are from different memory location 
// referential equality check weither two value refence the same object or not
// deep eqaulity function we needthird party plugging lodash thing 
// to install loadash we use command like npm install @types/lodash
//  to chevk deep lodash we have to write equal : isEqual
// writable signal with custum eqaulity functions 

//untracked function -- effect re-executed whenever the count is changes but perticular value nato want to change so we use untracted
// it doest couse affect to run 
// to couse uncomputation, prevent some signals form revaluation then we use that,for wrapping function it help full

// cleanup function in the effects -- we can optionally pass this function.
// effect function is created with call back that tae onclear as parameter

// rxjs intropobality pakage handi featueres and handi package it was giving to us
// handi methods - 
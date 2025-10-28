import { ChangeDetectionStrategy, Component, computed, Signal, signal, WritableSignal, effect } from '@angular/core';
import { single } from 'rxjs';

@Component({
  selector: 'app-computed',
  templateUrl: './computed.component.html',
  styleUrl: './computed.component.css',
  changeDetection : ChangeDetectionStrategy.OnPush,
})
export class ComputedComponent {
  // // Effect
  // count = signal(0);

  // userAction = signal('Clicked')

  // increment() {
  //   this.count.update((value) => value + 1);
  // }

  // ngOnInit(){
  //   this.userAction.set('submited');
  // }

  // constructor() {
  //   effect(() =>{
  //   console.log(`The current value is ${this.userAction()}`)
  // })
  // }
  //effect where not to use below - create circular updates a change then b change and also vice versa
  a = signal(0);
  b = signal(0);

  constructor(){
    effect(()=>{
      this.a.set(this.b() + 1)  // error shows
    },
    {allowSignalWrites : true}  // error solve using allowSignalWrites
  )
  }

//   showCount = signal(false)
//  count : WritableSignal<number> = signal(0);

//  items : WritableSignal<number[]> = signal ([1,2,3,4,5,6,7,8,9,10]);

//  evenItems : Signal<number[]> = computed(() => {
//   console.log(`Filtering even number ...`);
//   return this.items().filter((item)=> item % 2 === 0)
//  });

//  doubleCount : Signal<number> = computed(()=> this.count() * 2) // read only signals

 //computed signals dependencies are dynamic 
//  conditionalCount = computed(() => {
//   console.log('executing the computed')
//   if(!this.showCount()){
//     return "Nothing to show here"
//   } else{
//     return `The count value is ${this.count()}`
//   }
//  })

//  ngOnInit(){
//   // this.count.set(3);
//   // console.log(this.doubleCount());
//  }
 
//  getCondition(){
//   console.log(this.conditionalCount());
//  }

//  increment(){
//    this.count.update((value)=> value +1)
//  }

//  upadteShowCount(){
//   this.showCount.update((value)=> !value)
//  }

//  effect( () => {
//   console.log(`The current count is : ${count()}`)
//  })
//  expensiveComputation= computed(()=>{
//   console.log(`Expensive computation running...`)
//   return this.count() *100;
//  })
 
//  ngOnInit(){
//   console.log(this.doubleCount());
//   this.count.set(5);
//   console.log(this.doubleCount());
//  }

//  expensiveCount(){
//   console.log(this.expensiveComputation())
//  }

//  expensiveCount(){
//   console.log(this.evenItems())
//  }
 
//  incrementCount(){
//   this.count.update((value)=>value + 1);
//  }

//  incrementCount(){
//   this.items.set([10,15,20,25,30])
//  }


}


//computed signals are not directy modifiied they derived the value from other signals and dont accept direct asignment
//effects -side effect from one or more signals. we have to write effects always in constructor only.
//effect is function runs when signal changes initial execution once creat then it runs, tracking dependencies.
// for DOM manipolution also we can use the effects
// effectcs created in a component constructor
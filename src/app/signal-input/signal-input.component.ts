import { Component, computed, effect, input } from '@angular/core';

@Component({
  selector: 'app-signal-input',
  templateUrl: './signal-input.component.html',
  styleUrl: './signal-input.component.css'
})
export class SignalInputComponent {
  // firstName = input<string>();// optional
  // age = input<number>(0);//optonal
  // to make age alias we can write
  // age = input(0, {alias : 'StudentAge'})

  // lastName = input.required<string>();//required

  // deriving values 
  // ageMultiplied = computed(()=>this.age() * 2)

  // constructor(){
  //   effect(() =>{
  //     console.log(this.firstName())
  //   })
  // }

  // value transform 
  disabled =input(false, {
    transform : (value : boolean | string) =>{
      return typeof value === 'string' ? value === '' : value;
    }
  })
}

//  signal inputs -  allow componet values to be bound from parent component
// angular 19 onwords it is stable
//  two types - 1)optional - by default  2) required - must have value and declared using input.required
// derived values = change or modifiying the value
//  why we use signalinputs over @Input ?
// Answer = reactivity,type safety, derived value , easily computed the values,reselient and mentainabilty also it will help
// value transeforms - allow us to parse the input values without changing there intented value
// it convert row values from parent into the expected value of component
// transform always should be a pure function - they should have side effect and not depend on the external state
// if we need to chnge the meaning of input and perform action that should run when input changes then we use computed property and effects
// dirived values - able to use when input values by using computed properties and local monitors with effects


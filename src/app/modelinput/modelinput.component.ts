import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-modelinput',
  templateUrl: './modelinput.component.html',
  styleUrl: './modelinput.component.css'
})
export class ModelinputComponent {
  // model input -- it will help fortwo way data binding i.e parent comp bind and this can update this perticular value.
 checked = model(false);

//  standared inpuy
 disabled =input(false);

 toggle(){
  this.checked.update((value) => !value );
 }
}

// model input - allow two way data binding within the component , allow both the reading and writing of bond values
// standard input - read only for child comp and when parent pass the value child cannot directly modify it
// benifites of model input - two way data binding within the component  automatic modifing parent whenver the data get chnages and vice versa inthe context of reactive


import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {

  count =signal(0);

  increment(){
     this.count.update(value => value +1);
  }

  decrement(){
    this.count.update(value =>value -1 );
  }

  
}

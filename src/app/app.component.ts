import { Component, computed, effect, ElementRef, signal, viewChild, ViewChild, viewChildren } from '@angular/core';
import { Observable } from 'rxjs';
import { ComputedComponent } from './computed/computed.component';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { OutputobservableComponent } from './outputobservable/outputobservable.component';
import { SignalqueriesComponent } from './signalqueries/signalqueries.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'signalcrud';

  // componentToggle = signal(false)

  // onToggleComponent(){
  //   this.componentToggle.update((value)=> !value)
  // }

  // outputFromObservable
  // onNameChange(value : string){
  //   console.log(value);
  // }

  // outputToObservable
  // nameChanged$ !: Observable<string>
  // @ViewChild('computedSignal') computedSignal : OutputobservableComponent | null = null

  // ngAfterViewInit(){
  //   if(this.computedSignal){
  //     this.nameChanged$ = outputToObservable(this.computedSignal.nameChange)
  //   }
  // }

  // signal input
  // firstName  =  'Jhon';
  // lastName = 'Doe';
  // age =23

  // model signal
  // parentCheked = false;
  // isDisabled = false;

  // handleCheckedChange(newCheckedValue : boolean){
  //   this.parentCheked = newCheckedValue;
  // }

  // signalqueries - 1) view queries
  // divEl = viewChild<ElementRef>('el');//return signal for signle child
  // divEl=viewChildren<ElementRef>('el') // for multiple childrens

  // comp = viewChild(SignalqueriesComponent);  // here we get array of reference
  // comp = viewChild(SignalqueriesComponent, {read : ElementRef}) // when we want to show this comp is using as the element refence then as nativelemet
  
  // want to caputer element size
  // elementSize = computed(()=>{
  //   const el = this.divEl()?.nativeElement;
  //   return el ? el.offsetWidth * el.offsetHeight : 0;
  // })

  // constructor(){
  //   effect(()=>{
  //     console.log(this.elementSize())
  //     // console.log(this.divEl());
  //     console.log(this.comp())
  //   })
  // }

  // signalqueries - 2)content queries
  
}

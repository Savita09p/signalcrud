import { Component, contentChild, effect, ElementRef, signal, viewChild } from '@angular/core';
import { ContentqueryComponent } from '../contentquery/contentquery.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signalqueries',
  // imports:[CommonModule],
  templateUrl: './signalqueries.component.html',
  styleUrl: './signalqueries.component.css'
})
export class SignalqueriesComponent {
  // headerEl = contentChild<ElementRef>('h1');
  // headerEl = contentChild<ElementRef>('h1',{descendants : true});
  // widge = contentChild(ContentqueryComponent);

  // constructor(){
  //   effect(() =>{
  //     console.log(this.headerEl())
  //     console.log(this.widge())
  //   })
  // }
  requredel = viewChild.required('requiredEl');
  optionalEl = viewChild('optionalEl');
  showElement = signal(false);

  ngAfertViewInit(){
    console.log(this.requredel())
    console.log(this.optionalEl())
  }

  toggleElement(){
    // this.showElement.set(!this.showElement)
    this.showElement.update((value) => !value)
  }
}

// ng provides two types of queries - 1) view queries, 2)content queries
// 1)view queries - viewchild - retrive single result 

//  signal queriy returns element ref instaed of comp refe
// 2) content queries - retrive single element

// bydefault queries retrive the direct children only, if we use decendent true  the we able to get value
// child queries - ng allows you to access element / child component 


import { Component, inject, Injectable, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, of, switchMap } from 'rxjs';

// having service class quary service
@Injectable({
  providedIn : 'root'
})
class QueryService{
  query = signal('');
}

@Component({
  selector: 'app-tow-observable',
  templateUrl: './tow-observable.component.html',
  styleUrl: './tow-observable.component.css'
})
export class TowObservableComponent {
  // toObservable function 
  query = inject(QueryService).query


  query$ = toObservable(this.query);


  results$=this.query$.pipe(switchMap((query) => of(query)))

  ngOnInit(){
    this.query.set('a')
    this.query.set('b')
    this.query.set('c')// answer c bcz timing behaviour is imp here.
  }

  onQueryChange(event : Event){
    this.query.set((event.target as HTMLInputElement).value)
  }
}

// toObservable - it convert reactive signalinto an observable
// monitors the signal changes 
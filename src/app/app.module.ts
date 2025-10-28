import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient } from '@angular/common/http';
import { StdComponent } from './student/std/std.component';
import { CounterComponent } from './counter/counter.component';
import { ComputedComponent } from './computed/computed.component';
import { EffectsComponent } from './effects/effects.component';
import { RxjsComponent } from './rxjs/rxjs.component';
import { TowObservableComponent } from './tow-observable/tow-observable.component';
import { OutputobservableComponent } from './outputobservable/outputobservable.component';
import { SignalInputComponent } from './signal-input/signal-input.component';
import { ModelinputComponent } from './modelinput/modelinput.component';
import { SignalqueriesComponent } from './signalqueries/signalqueries.component';
import { ContentqueryComponent } from './contentquery/contentquery.component';

@NgModule({
  declarations: [
    AppComponent,
    StdComponent,
    CounterComponent,
    ComputedComponent,
    EffectsComponent,
    RxjsComponent,
    TowObservableComponent,
    OutputobservableComponent,
    SignalInputComponent,
    ModelinputComponent,
    SignalqueriesComponent,
    ContentqueryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    
    
  ],
  providers: [
    provideHttpClient()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

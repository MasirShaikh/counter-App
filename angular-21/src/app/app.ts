import { Component, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 count:WritableSignal<number>=signal<number>(0)
 
 increment(){
  this.count.update((val)=>val+1)
 }
 
 decrement(){
  this.count.update((val)=>val-1)
 }

 reset(){
  this.count.set(0)
 }

 name:WritableSignal<string>=signal<string>('')
 
 resetvalue(){
  this.name.set("shaikh Masir")
 }
 setValue(value:string){
  this.name.set(value)
 }

}

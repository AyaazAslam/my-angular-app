import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
   isDarkMode:boolean = false;
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
  }
  counter = 0;
  handletheClick(val: string) {
    if (val =='increment') {
      this.counter=this.counter+1;
    } else if (val =='decrement') {
      if(this.counter>0)
      {
        this.counter=this.counter-1;
      }
      
    }
    else  {
      this.counter = 0;
    }
  }
}

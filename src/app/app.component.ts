import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DirectivesComponent } from './components/directives/directives/directives.component';
import { DependencyComponent } from './components/dependency/dependency.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,DirectivesComponent,DependencyComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Pranit';

  name = "Sid"

  updateName() {
    setTimeout(() => {
      this.name = "Sujit"
    }, 3000)
  }

count=0

countUpdate(num:number){
  this.count=this.count+num
}

Myname=signal("Ashish")

constructor(){
  effect(()=>{
    console.log("Updated Name "+ this.Myname())
  })
}

updateMyname(){
  this.Myname.set("Ashish Chavan")
}


counter=signal(2)

value=computed(()=>this.counter()*2)

updateCounter(){
this.counter.update(val=>val+1)
}
}

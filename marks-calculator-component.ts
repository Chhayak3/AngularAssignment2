import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-marks-calculator-component',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './marks-calculator-component.html',
  styleUrl: './marks-calculator-component.css',
})
export class MarksCalculatorComponent {
 userName='';
 bio:string=' ';
 isSubscribed:boolean=false;
 selectedCity:string='';
 bgColor='';
 subject1:number=0;
 subject2:number=0;
 subject3:number=0;
 subject4:number=0;
 subject5:number=0;

 total:number=0;
 getTotal(){

 this.total=
 Number(this.subject1) +
 Number(this.subject2)+
 Number(this.subject3)+
 Number(this.subject4)+
 Number(this.subject5);

 }

 getAverage():number{
  return this.total/5;
 }

}

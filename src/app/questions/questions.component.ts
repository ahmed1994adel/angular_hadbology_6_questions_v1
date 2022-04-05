import { Component, OnInit } from '@angular/core';
import { List } from "../../shared/list";
import { Router } from '@angular/router';
import { AppComponent } from '../app.component';
import { LocalStorageService} from 'angular-web-storage';

@Component({
  selector: 'app-questions',
  templateUrl: './questions.component.html',
  styleUrls: ['./questions.component.css']
})
export class QuestionsComponent implements OnInit {

  lists : List[] = [];
  total:number = 0;
  index:number = -1;

  display: any="00:00";
  timer:any;
  phone:boolean=false;
  removeOne:boolean=false;
  removeTwo:boolean=false;

  help:boolean=false;

  firstCkeck:boolean=false;
  seconedCkeck:boolean=false;
  thirdCkeck:boolean=false;
  fourthCkeck:boolean=false;

  
  constructor(private local: LocalStorageService,private router: Router,private application:AppComponent){
    this.application.right.stop();
    this.application.wrong.stop();

    this.application.background.play();

    this.lists = this.local.get('data');

    if(this.lists.length >0){
      this.index = 0;

    }
  }

  ngOnInit(): void {
    this.start(1);

  }

  

  addOne(){

    this.total = this.total + 1;

    if(this.total > 60){
      this.total=60;

    }

  }
  addFive(){
    this.total = this.total + 5;
    if(this.total > 60){
      this.total=60;

    }

  }
  minusOne(){
    this.total = this.total - 1;

  }
  minusFive(){
    this.total = this.total - 5;

  }

  back(){
    this.firstCkeck = false;
    this.seconedCkeck = false;
    this.thirdCkeck = false;
    this.fourthCkeck = false;

    if(this.index > 0 && this.index != -1 && this.lists[this.index-1].check == "yes"){
      this.index = this.index - 1;

      this.display = "00:00";
      this.start(0);

    }



  }
  next(){
    

    
    this.firstCkeck = false;
    this.seconedCkeck = false;
    this.thirdCkeck = false;
    this.fourthCkeck = false;
    this.help = false;


    if(this.index == 5 && this.lists[this.index].check == "yes"){

      this.local.set('total',this.total);
      window.location.href = 'end'; 

    }

    if(this.index < 5 && this.index != -1 && this.lists[this.index].check == "yes"){

      if(this.lists.length > this.index + 1){
        this.index = this.index + 1;

        if(this.lists[this.index].check != "yes"){

          this.display = "00:00";
          this.start(1);
  
        }

      }

    }



  }

  checkClick(i:number,answer:string){




    if(i != -1 && this.index <= 5 && this.index >= 0 ){
      this.start(0);

      if(this.lists[i].check == "yes"){

        this.firstCkeck = false;
        this.seconedCkeck = false;
        this.thirdCkeck = false;
        this.fourthCkeck = false;
          
        this.lists[i].wrong = "";
        this.lists[i].right = "yes";
      }

      if(answer == 'answer1' && this.lists[i].check != "yes"){
        this.firstCkeck = true;
        this.seconedCkeck = false;
        this.thirdCkeck = false;
        this.fourthCkeck = false;
    
      }
      if(answer == 'answer2' && this.lists[i].check != "yes"){
        this.firstCkeck = false;
        this.seconedCkeck = true;
        this.thirdCkeck = false;
        this.fourthCkeck = false;
    
      }
      if(answer == 'answer3' && this.lists[i].check != "yes"){
        this.firstCkeck = false;
        this.seconedCkeck = false;
        this.thirdCkeck = true;
        this.fourthCkeck = false;
    
      }
      if(answer == 'answer4' && this.lists[i].check != "yes"){
        this.firstCkeck = false;
        this.seconedCkeck = false;
        this.thirdCkeck = false;
        this.fourthCkeck = true;
    
      }
    }

  }

  checkAnswer(i:number,answer:string){
    this.firstCkeck = false;
    this.seconedCkeck = false;
    this.thirdCkeck = false;
    this.fourthCkeck = false;


    if(i != -1 && this.index <= 5 && this.index >= 0 ){

      var ans = this.lists[i].correct;


      if(this.lists[i].check != "yes"){


        if(ans == answer){
          this.application.right.stop();
          this.application.wrong.stop();
          this.application.background.stop();

          this.lists[i].right = "yes";
          this.lists[i].wrong = "";

          var self = this;
          setTimeout(function(){
            self.application.background.play();
          },2000)
          this.application.right.play();

    
        }
        else{
          this.application.right.stop();
          this.application.wrong.stop();
          this.application.background.stop();

          this.lists[i].right = "";
          this.lists[i].wrong = answer;

          var self = this;
          setTimeout(function(){
            self.application.background.play();
          },2000)

          this.application.wrong.play();
  
        }

        this.lists[i].check = "yes";
      }

    }


  }
  removeOneAnswer(i:number){
    if(i != -1){

      if(this.lists[i].check != "yes" && this.removeOne == false && this.help== false){

        var x = Math.floor(Math.random() * 5);
        var y = 0;
        var ans = this.lists[i].correct;
        if(ans == 'answer1'){
          y=1;
    
        }
        if(ans == 'answer2'){
          y=2;
        }
        if(ans == 'answer3'){
          y=3;
        }
        if(ans == 'answer4'){
          y=4;
        }
    
        if(x == 0 || x == y){
          this.removeOneAnswer(i);
        }
        else{

          if(x == 1){
            this.lists[i].answer1 ='';
      
          }
          if(x == 2){
            this.lists[i].answer2 ='';
          }
          if(x == 3){
            this.lists[i].answer3 ='';
          }
          if(x == 4){
            this.lists[i].answer4 ='';
          }
          this.removeOne = true;
          this.help = true;

        }
  
      }
      

    }


  }

  removeTwoAnswer(i:number){
    if(i != -1){

      if(this.lists[i].check != "yes" && this.removeTwo == false && this.help== false){

        var x = Math.floor(Math.random() * 5);
        var z = Math.floor(Math.random() * 5);

        var y = 0;
        var ans = this.lists[i].correct;
        if(ans == 'answer1'){
          y=1;
        }
        if(ans == 'answer2'){
          y=2;
        }
        if(ans == 'answer3'){
          y=3;
        }
        if(ans == 'answer4'){
          y=4;
        }
    
        if(x == 0 || x == y || x == z || z == y || z == 0){
          this.removeTwoAnswer(i);
        }
        else{

          if(x == 1){
            this.lists[i].answer1 ='';
      
          }
          if(x == 2){
            this.lists[i].answer2 ='';
          }
          if(x == 3){
            this.lists[i].answer3 ='';
          }
          if(x == 4){
            this.lists[i].answer4 ='';
          }

          if(z == 1){
            this.lists[i].answer1 ='';
      
          }
          if(z == 2){
            this.lists[i].answer2 ='';
          }
          if(z == 3){
            this.lists[i].answer3 ='';
          }
          if(z == 4){
            this.lists[i].answer4 ='';
          }

          this.removeTwo = true;
          this.help = true;

        }
  
      }
      

    }


  }
  

  
  viewImage(imge:string){

    
    
    if(imge == 'assets/images/habdology_call.png' && this.help== false && this.phone== false){

      var modal = document.getElementById("myModal");
      var modalImg = document.getElementById("img01");    
      (<HTMLInputElement>modal).style.display = "block";
      (<HTMLInputElement>modalImg).src = imge;

      this.phone = true;
      this.help = true;
    }
    

  }
  closeImage(){

    var span = document.getElementsByClassName("modal")[0];
    (<HTMLInputElement>span).style.display = "none";

  }

  start(minute:any) {

    if(minute == 0){
      clearInterval(this.timer);
      return;

    }


    let seconds = minute * 60;
    let textSec: any = "0";
    let statSec = 60;

    const prefix = minute < 10 ? "0" : "";

    this.timer = setInterval(() => {
      seconds--;
      if (statSec != 0) statSec--;
      else statSec = 59;
      if (statSec < 10) {
        textSec = "0" + statSec;
      } else {
        textSec = statSec;
      }

      this.display = `${prefix}${Math.floor(seconds / 60)}:${textSec}`;

      if (seconds == 0) {
        clearInterval(this.timer);
      }
    }, 1000);
  }


}



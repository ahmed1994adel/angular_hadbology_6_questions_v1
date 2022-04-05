import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AppComponent } from '../app.component';
import * as XLSX from 'xlsx';
import { List } from "../../shared/list";
import { LocalStorageService} from 'angular-web-storage';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent implements OnInit {
  
  data : List[] = [];


  constructor(private local: LocalStorageService,private router: Router,private application:AppComponent) { 

    this.local.set("data",this.data);
    this.local.set("total",0);


  }

  ngOnInit(): void {


    this.application.right.stop();
    this.application.wrong.stop();

    this.application.background.play();

  }


  
  clickPlay(){

    if(this.data.length != 0){

      this.application.right.stop();
      this.application.wrong.stop();
  
      this.application.background.play();
      window.location.href = 'questions'; 
    }


  }

  clickExit(){
    this.application.right.stop();
    this.application.background.stop();

    setTimeout("window.open('about:blank', '_self')",3000);


  }


  onFileChange(ev:any) {


    let workBook:any = null;
    let jsonData = null;
    const reader = new FileReader();
    const file = ev.target.files[0];
    reader.onload = (event) => {
      const data = reader.result;
      workBook = XLSX.read(data, { type: 'binary' });
      jsonData = workBook.SheetNames.reduce((initial:any, name:any) => {
        const sheet = workBook.Sheets[name];
        initial[name] = XLSX.utils.sheet_to_json(sheet);
        return initial;
      }, {});

      this.data = jsonData["Sheet1"];
      this.local.set('data',this.data);
    }
    reader.readAsBinaryString(file);

    
  }

  viewImage(imge:string){

    var modal = document.getElementById("myModal");
    var modalImg = document.getElementById("img01");    
    (<HTMLInputElement>modal).style.display = "block";
    (<HTMLInputElement>modalImg).src = imge;

    
  }
  closeImage(){

    var span = document.getElementsByClassName("modal")[0];
    (<HTMLInputElement>span).style.display = "none";

  }


}

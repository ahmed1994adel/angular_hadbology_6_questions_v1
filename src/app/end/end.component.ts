import { Component, OnInit } from '@angular/core';
import { LocalStorageService} from 'angular-web-storage';
import { AppComponent } from '../app.component';
import * as XLSX from 'xlsx';
import { List } from "../../shared/list";


@Component({
  selector: 'app-end',
  templateUrl: './end.component.html',
  styleUrls: ['./end.component.css']
})
export class EndComponent implements OnInit {
  data : List[] = [];
  total:number = 0;

  constructor(private local: LocalStorageService,private application:AppComponent) { }

  ngOnInit(): void {


    this.application.right.stop();
    this.application.wrong.stop();

    this.application.background.play();

    this.total = this.local.get('total');
    if(this.total == null){
      this.total = 0;
    }    
    else{
      this.total = Math.floor( (this.total*10) / 6);

    }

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

    setTimeout("window.open('about:blank', '_self')",2000);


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
}

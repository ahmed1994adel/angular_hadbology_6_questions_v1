export class List {
  
  id: number;
  question: string;
  answer1: string;
  answer2: string;
  answer3: string;
  answer4: string;
  correct: string;
  check: string;
  right: string;
  wrong: string;



  constructor(){
    this.id = 0;
    this.question = "";
    this.answer1 = "";
    this.answer2 = "";
    this.answer3 = "";
    this.answer4 = "";
    this.correct = "";
    this.check = "";
    this.right = "";
    this.wrong = "";

  }

  public deserialize(input: any) {
    Object.assign(this, input);
    return this;
  }
}
import { Component } from '@angular/core';
import { AccountsDemo1b } from './model/accounts-demo1b.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'accountsDemo1b';

// our code from here below:.......

acNo: number=0;
actype: string="";
balance: number=0;
description: string="";

//creating ArrayList = new ArrayList<> ()
  public accounts: AccountsDemo1b[]=[];

  public constructor()  {}

  // ngOnINit() method

  ngOnInit() : void {
      let ac1:AccountsDemo1b= new AccountsDemo1b(111111111, "Current", 222222, "This is new Account");
      let ac2:AccountsDemo1b= new AccountsDemo1b(222222222, "Savings", 1200, "This is new account1");
      let ac3:AccountsDemo1b= new AccountsDemo1b(333333333, "Checking", 2000, "This is new account2");
      let ac4:AccountsDemo1b= new AccountsDemo1b(444444444, "FamilyAc", 30000, "This is new account 3");
      let ac5:AccountsDemo1b= new AccountsDemo1b(5555555555, "Not Okay", 4000, "This is old account3");

      this.accounts.push(ac1); //[0]
      this.accounts.push(ac2); //[1]
      this.accounts.push(ac3); //[2]
      this.accounts.push(ac4); //[3]
      this.accounts.push(ac5); //[4]
  }

  public createAccount(): void {
      console.log("Ahahahah");
      let ac: AccountsDemo1b= new AccountsDemo1b (this.acNo, this.actype, this.balance, this.description);
      this.accounts.push(ac);
      this.acNo=0;
      this.actype="";
      this.balance=0;
      this.description="";
  }

  public cdelete(account:AccountsDemo1b) : void {
    console.log(account);
    this.accounts=this.accounts.filter(ac=>ac.acNo!=account.acNo);
  }







}

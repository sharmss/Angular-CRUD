import { Component } from '@angular/core';
import { ServiceService } from './service.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'crud';
  user:any;
  userId:any;
  
  
  constructor(private s:ServiceService){
    this.load();
  }

  myForm=new FormGroup({
    username:new FormControl('',Validators.required),
    email:new FormControl('',Validators.required)
  })
  submit(){
    if(this.myForm.valid){
     console.log(this.myForm.value)
    // alert("success")
    if(this.userId){
        this.s.updateUser(this.userId,this.myForm.value).subscribe(res=>{
           console.log("updated");
           this.load();
           this.myForm.reset();
           this.userId=null;           
        });

        } else{
      this.s.addUser(this.myForm.value).subscribe(res=>{
      console.log(res);
      this.load();
      this.myForm.reset()
      });
    }
  }
  }
    load(){
      this.s.loadUser().subscribe(res=>{
        this.user=res;
     });
     }
     edit(data:any){
        this.userId=data.id;
        this.myForm.patchValue({
          username:data.username,
          email:data.email
        });
      }

     delete(id:any){
      this.s.deleteUser(id).subscribe(()=>{
         alert("deleted");
         this.load();
      });
     } 
    } 
  



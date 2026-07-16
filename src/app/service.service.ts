import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  api="http://localhost:3002/data"
  constructor(private http:HttpClient) { }

  addUser(data:any){
     return this.http.post(this.api,data)
  }

  loadUser(){
    return this.http.get(this.api)
  }

  updateUser(id:any,data:any){
    return this.http.put(
      `${this.api}/${id}`,data
    );
  }
    deleteUser(id:any){
    return this.http.delete(
      `${this.api}/${id}`
    )
  }
}




  



  

  

 


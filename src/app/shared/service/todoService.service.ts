import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Ires, Itodo } from '../model/Itodo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {


  private emiteditobj$ : Subject<Itodo> = new Subject<Itodo>();
  editobjObs : Observable<Itodo> = this.emiteditobj$.asObservable()

  todoArr = [
    {
      id: 1,
      todoItem: 'Learn Angular',
      isCompleted: false,
    },
    {
      id: 2,
      todoItem: 'Practice TypeScript',
      isCompleted: true,
    },
  ];

  constructor() {}

  fetchAll() : Observable<Itodo[]>{
    return of(this.todoArr)

  }

  createNewTodo(newObj : Itodo) : Observable<Ires<Itodo>>{
    this.todoArr.unshift(newObj);
    return of({
      msg : `New todo with id ${newObj.id} is Added Successfully..!`,
      data : newObj
    })

  }

  editObj(editObj : Itodo){
    this.emiteditobj$.next(editObj)
  }

  onUpdateObj(updatedObj : Itodo) : Observable<Ires<Itodo>> {
    let GETINDEX = this.todoArr.findIndex(t => t.id === updatedObj.id);
    this.todoArr[GETINDEX] = updatedObj;
    return of({
      msg : `The todo with id ${updatedObj.id} is Updated Successfully..!`,
      data : updatedObj
    })

  }

  onRemove(removeId : number) : Observable<Ires<Itodo>>{
     let GETINDEX = this.todoArr.findIndex(t => t.id === removeId);
    let arr = this.todoArr.splice(GETINDEX,1)
    return of({
      msg : `The todo with id ${removeId} is Removed Successfully..!`,
      data : arr[0]
    })

  }
}

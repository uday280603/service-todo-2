import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../service/todoService.service';
import { SnackBarService } from '../../service/snackbar.service';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  @ViewChild('todoForm')todoForm!: NgForm
  isInEditMode : boolean = false;
  editObjToPatch !: Itodo;

  constructor(private _todoService : TodoService , private _snackbar : SnackBarService) { }

  ngOnInit(): void {
    this.onEdit()
  }

  onAddTodo(){
    if(this.todoForm.valid){
      let NEW_OBJ = {
        id: Date.now(),
      ...this.todoForm.value
      }

      this._todoService.createNewTodo(NEW_OBJ)
      .subscribe({
        next : data =>{
          this._snackbar.openSnackBar(data.msg)
        },
        error : err =>{
          this._snackbar.openSnackBar(err)
        }
      })

    }

  }

  onEdit(){
    this._todoService.editobjObs.subscribe({
      next : data =>{
        this.todoForm.form.patchValue(data);
        this.isInEditMode = true;
        this.editObjToPatch = data
      }

    })
  }

  onUpdate(){
    if(this.todoForm.valid){
        let UPDATED_OBJ = {
        id: this.editObjToPatch.id,
      ...this.todoForm.value
      }

      this._todoService.onUpdateObj(UPDATED_OBJ)
      .subscribe({
        next : data =>{
          this._snackbar.openSnackBar(data.msg);
          this.todoForm.reset();
          this.isInEditMode = false;
        },
        error : err =>{
          this._snackbar.openSnackBar(err)
        }
      })


    }
  }

}

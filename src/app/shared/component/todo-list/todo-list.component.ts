import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { TodoService } from '../../service/todoService.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  getAllTods!: Itodo[];

  constructor(private _todoService: TodoService , private _matDialog : MatDialog) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this._todoService.fetchAll().subscribe({
      next: (data) => {
        this.getAllTods = data;
      },
    });
  }

  onEditTodo(editObj : Itodo){
      this._todoService.editObj(editObj)
  }

  onRemove(removeId : number){
    let config = new MatDialogConfig();
    config.disableClose = true;
    config.data = `Are you sure to remove the todo with id ${removeId}..?`
    let matRef = this._matDialog.open(GetConfirmComponent , config);
    matRef.afterClosed().subscribe(getConfirm =>{
      if(getConfirm){
        this._todoService.onRemove(removeId)

      }
    })


  }

  trackByFun(index: number , item  : Itodo){
    return item.id
  }
}

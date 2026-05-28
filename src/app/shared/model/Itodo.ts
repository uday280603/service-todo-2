

export interface Itodo {
     id: number;
    todoItem: string;
    isCompleted: boolean;
}


export interface Ires<T>{
    msg : string,
    data : Itodo
}
import {format} from 'date-fns';

export class TodoItem {
    constructor(title, desc, dueDate, priority){
        this.id = crypto.randomUUID();
        this.title = title;
        this.desc = desc;
        this.dueDate = format(new Date(dueDate), 'dd/MM/yyyy');
        this.isCompleted = false;
        this.priority = priority
    }

    toggleCompleted(){
        this.isCompleted = !this.isCompleted
    }
}





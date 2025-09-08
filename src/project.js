import { TodoItem } from "./task";

export class Project {
   constructor(id, name, todoItems){
    this.id = id || crypto.randomUUID()
    this.name = name;
    this.todoItems = [];
   }

   addItem(title, desc, dueDate, priority){
    const item = new TodoItem(title, desc, dueDate, priority)
    this.todoItems.push(item);
    return item
   }

   removeItem(itemId){
    const index = this.todoItems.findIndex(item => itemId === item.id)
        if (index !== -1){
            this.todoItems.splice(index, 1);
            return true
        } 
        return false
   }

   findItem(itemId){
    return this.todoItems.find(item => item.id === itemId)
   }

   getAllItems(){
    return this.todoItems;
   }
}
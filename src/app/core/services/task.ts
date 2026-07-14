import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Task {

    private http = inject(HttpClient);
    
    ulrUsers = 'https://jsonplaceholder.typicode.com/users';
    urlTodos = 'https://jsonplaceholder.typicode.com/todos'; 

    getUsers() {
        return this.http.get<any[]>(this.ulrUsers);
    }

    getTodos() {
        return this.http.get<any[]>(this.urlTodos);
    }

}

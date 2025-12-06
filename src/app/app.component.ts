import { Component, Input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { DUMMY_USERS } from './dummy-users';
import { TasksComponent } from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'first-app';
  users = DUMMY_USERS;

  selecteduserId ?: string ;

  // selectedUser = this.users[0].name;
  get selectedUser() {
    return this.users.find((user) => user.id === this.selecteduserId);
  }

  onSelectUser(id: string) {
    this.selecteduserId = id;
    // for(var i = 0 ; i < this.users.length; i++){
    //   if(this.selecteduserId === this.users[i].id){
    //     this.selectedUser = this.users[i].name;
    // }
    // }
  }
}

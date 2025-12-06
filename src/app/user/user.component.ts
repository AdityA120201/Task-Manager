import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

interface User {
  id: string;
  name: string;
  avatar: string;
}
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  @Input({ required: true }) user!: User;
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Output() select = new EventEmitter();
  // selectedUser = DUMMY_USERS[1];
  // users = DUMMY_USERS;

  get imagePath() {
    return `assets/users/${this.user.avatar}`;
  }

  onUserSelect() {
    // let randomidx = Math.floor(Math.random() * this.users.length);
    // this.selectedUser = DUMMY_USERS[randomidx];

    this.select.emit(this.user.id);
  }
}

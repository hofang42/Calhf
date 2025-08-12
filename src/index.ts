interface User {
  id: number;
  name: string;
  email: string;
}

class UserService {
  private users: User[] = [];

  addUser(user: User): void {
    this.users.push(user);
  }

  getUserById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  getAllUsers(): User[] {
    return this.users;
  }
}

// Example usage
const userService = new UserService();

userService.addUser({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

userService.addUser({
  id: 2,
  name: 'Jane Smith',
  email: 'jane@example.com',
});

// Get all users (demonstrates the service functionality)
const allUsers = userService.getAllUsers();
export { userService, allUsers };

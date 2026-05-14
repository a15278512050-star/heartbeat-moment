import bcrypt from "bcryptjs";

// 用户类型
export interface User {
  id: number;
  username: string;
  created_at: string;
}

// 数据库行类型（包含密码）
interface UserRow {
  id: number;
  username: string;
  password: string;
  created_at: string;
}

// 内存存储用户列表
let usersInMemory: UserRow[] = [];

// 初始化一些测试用户
function initializeTestUsers(): void {
  if (usersInMemory.length === 0) {
    // 创建一个测试用户
    const testUser: UserRow = {
      id: 1,
      username: "test",
      password: bcrypt.hashSync("123456", 10), // 密码 123456
      created_at: new Date().toISOString(),
    };
    usersInMemory = [testUser];
  }
}

// 根据用户名查找用户
export async function findUserByUsername(username: string): Promise<UserRow | null> {
  initializeTestUsers();
  return usersInMemory.find(u => u.username === username) || null;
}

// 根据ID查找用户
export async function findUserById(id: number): Promise<User | null> {
  initializeTestUsers();
  const user = usersInMemory.find(u => u.id === id);
  if (!user) return null;
  
  // 不返回密码
  return {
    id: user.id,
    username: user.username,
    created_at: user.created_at,
  };
}

// 创建新用户（密码bcrypt加密）
export async function createUser(username: string, password: string): Promise<User | null> {
  initializeTestUsers();
  
  // 检查用户名是否已存在
  if (usersInMemory.find(u => u.username === username)) {
    return null;
  }
  
  // 密码哈希加密，salt rounds = 10
  const hashedPassword = await bcrypt.hash(password, 10);
  
  const newUser: UserRow = {
    id: usersInMemory.length > 0 ? Math.max(...usersInMemory.map(u => u.id)) + 1 : 1,
    username,
    password: hashedPassword,
    created_at: new Date().toISOString(),
  };
  
  usersInMemory.push(newUser);
  
  // 返回不含密码的用户信息
  return {
    id: newUser.id,
    username: newUser.username,
    created_at: newUser.created_at,
  };
}

// 验证密码
export async function verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}

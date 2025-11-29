export interface UserEntity {
  id: string
  name: string
  email: string
  role: 'engineer' | 'supervisor' | 'operator'
}


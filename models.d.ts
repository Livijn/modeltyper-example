export interface User {
  // columns
  id: number
  name: string
  email: string
  email_verified_at: string | null
  password?: string
  remember_token?: string | null
  created_at: string | null
  updated_at: string | null
  // mutators
  some_array: array
  some_boolean: bool
  // relations
  notifications: DatabaseNotification[]
  // counts
  notifications_count: number
  // exists
  notifications_exists: boolean
}

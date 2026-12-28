import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Role = 'Administrator' | 'Manager' | 'Regular User'
export interface DemoUser { id: string; name: string; role: Role }
interface AuthState { user: DemoUser | null }
const initialState: AuthState = { user: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginAs(state, action: PayloadAction<DemoUser>) { state.user = action.payload },
    logout(state) { state.user = null }
  }
})
export const { loginAs, logout } = authSlice.actions
export const demoUsers: DemoUser[] = [
  { id: 'admin-01', name: 'Alex Morgan', role: 'Administrator' },
  { id: 'manager-01', name: 'Sam Taylor', role: 'Manager' },
  { id: 'user-01', name: 'Jordan Lee', role: 'Regular User' }
]
export default authSlice.reducer

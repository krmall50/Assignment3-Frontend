import { configureStore } from '@reduxjs/toolkit'
import fieldsReducer from '../features/fields/fieldsSlice'
import dataReducer from '../features/data/dataSlice'
import forecastsReducer from '../features/forecast/forecastSlice'
import authReducer from '../features/auth/authSlice'
export const store = configureStore({
 reducer: { fields: fieldsReducer, data: dataReducer, forecasts: forecastsReducer, auth: authReducer }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

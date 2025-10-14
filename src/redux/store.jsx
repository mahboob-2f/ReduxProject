import { configureStore } from '@reduxjs/toolkit'
import { CartSlice } from './Slices/Cartslice'


export default configureStore({
  reducer: {
    cart:CartSlice.reducer,
  },
})
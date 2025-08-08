import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface CounterState {
  count: number;
  isReady: boolean;
}

const initialState: CounterState = {
  count: 5,
  isReady: false,
}

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {

    //? Cada reducer tiene su state y su action en el param
    //Debe producir un nuevo estado basado en la accion

    initCounterState(state, action: PayloadAction<number>) {
      if (state.isReady) return; // Actualmente no hay mucha info de next 13 con redux, y toca usar una bandera para resolver un problema en el componene del CartCounter

      state.count = action.payload;
      state.isReady = true;
    },

    addOne(state) { //Incrementar el contador en 1
      state.count++;
    },

    substractOne(state) {
      if (state.count === 0) return;
      state.count--;
    },

    resetCount(state, action: PayloadAction<number>) {
      if (action.payload < 0) action.payload = 0;
      state.count = action.payload;
    }
  }
});

export const { addOne, substractOne, resetCount, initCounterState } = counterSlice.actions;

export default counterSlice.reducer;
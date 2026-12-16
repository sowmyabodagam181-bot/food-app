import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },
        removeFromCart: (state, action) => {
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    },
     clearCart: () => {
      return [];
    },
     incrementQuantity: (state, action) => {
  let itemindex = state.findIndex(
    (item) => item.name === action.payload.name
  );

  if (itemindex !== -1) {
    state[itemindex].quantity += 1;
  }
},
decrementQuantity: (state, action) => {
  let itemindex = state.findIndex(
    (item) => item.name === action.payload.name
  );

  if (itemindex !== -1) {
    if (state[itemindex].quantity > 1) {
      state[itemindex].quantity -= 1;
    }
  }
},
    }
});

export const {addToCart, removeFromCart, clearCart, incrementQuantity, decrementQuantity} = cartSlice.actions; 
export default cartSlice.reducer
   
import { createSlice } from "@reduxjs/toolkit";
const initialState ={
    cart :localStorage.getItem('CART') ? JSON.parse(localStorage.getItem('CART')):[],
    status:'initial'
}

export const cartSlice = createSlice({
    name:'CartSlice',
    initialState,
    reducers:{
        addtoCart:(state,action)=>{
           let {cartObj} = action.payload
           state.cart = [cartObj,...state.cart]
           localStorage.setItem('CART',JSON.stringify(state.cart))
        },
        deleteCart:(state,action)=>{
            let {id} = action.payload
            state.cart = state.cart.filter((obj)=>obj.id != id)
            localStorage.setItem('CART',JSON.stringify(state.cart))
        },
        changeQuantity:(state,action)=>{
            const { id, finalQty } = action.payload;

            const item = state.cart.find(obj => obj.id === id);

            if (item) {
                item.qty = finalQty;
            }
        }
    }
})

export const {addtoCart,deleteCart,changeQuantity} = cartSlice.actions
export default cartSlice.reducer
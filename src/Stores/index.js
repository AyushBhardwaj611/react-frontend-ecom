import { createStore, combineReducers, applyMiddleware } from "@reduxjs/toolkit";
import CartReducer from "./CartReducer";
import CategoriesReducer from "./CategoriesReducer";
import thunk from "redux-thunk";
import Cart from "../components/Cart";
import Categories from "../components/Categories";

const reducer = combineReducers({
    Cart: CartReducer,
    Categories: CategoriesReducer,
    })

const store = createStore(reducer, applyMiddleware(thunk));

export default store;


 // since we are having more than one combineReducers, we will move this file into the stores folder in cartStore file.
 // there can only be one store in redux, but reducers can be multiple,thats why we create multiple reducers



 //here we need to add the thunk and apply midleware to the store
 //in order to dispatch functions as well in the objects with the dispatch method
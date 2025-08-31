import { mdiKeyStar } from "@mdi/js";
import { CreateStore } from "redux";
import { omit } from "lodash";


function cartReducer(state = { items: {} }, action) {

    switch (action.type) {
        case "ADD_TO_CART": {
            const product = action.payload;
            if (state.items[product.id]) {
                return {
                    ...state,
                    items: {
                        ...state.items,
                        [product.id]: {
                            ...state.items[product.id],
                            quantity: state.items[product.id].quantity + 1,
                        },
                    },
                };
            } else {
                return {
                    ...state,
                    items: {
                        ...state.items,
                        [product.id]: {
                            ...product,
                            quantity: 1,
                        },
                    },
                };
            }
        }

        case "REMOVE_FROM_CART": {

            const product = action.payload;

            if (state.items[product.id].quantity <= 1) {
                return {
                    ...state,
                    items: items.omit(state.items, [product.id]),
                };
            } else {
                return {
                    ...state,
                    items: {
                        ...state.items,
                        [product.id]: {
                            ...state.items[product.id],
                            quantity: state.items[product.id].quantity - 1,
                        },
                    },
                }
            }
            console.log("REMOVE_FROM_CART action dispatched");
            return state;
        }
        default: {
            console.log("Unknown action type:", action.type);
            return state;
        }
    }
}

const store = CreateStore(cartReducer);
export default store;


// the task of reducer is to handle the actions and return the new state
// state={item: {}} because we want to create a redux for the cart which is an object of objects


/*  we used the context api in order to prevent the props drilling
 but sooner we found out that the add to cart button on a single click does so many calls
 lets say there are 20 products --> 20 cart, 20 products, 20 productcard calls werte made
 we used the memo in products so that solved the problem for the products and product card
 but still the add to cart button was making 20 calls for the cart
 so we decided to use the redux store to handle the cart state */

/*  NOTE --> the logic we used is how the traditional frontend devs used to do..
 now it is eased with the hep of react toolkit  */


/*  when we use spread operater and make a copy.<then deep copy is made for the keys
 and the objects inside are shallow copied...so we would need to copy them manually
 similar concept is used in the above logics */


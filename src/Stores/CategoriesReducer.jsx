import Categories from "../components/Categories";



function loadCategories() {

    return function(dispatch) {
        fetch("https://api.escuelajs.co/api/v1/categories")
            .then(response => response.json())
            .then(data => {
                dispatch({ type: "LOAD_CATEGORIES", payload: data });
            })
            .then(() => console.log(data));
    }
}

function CategoriesReducer(state = {Categories: []}, action) {
    switch (action.type) {
        case "LOAD_CATEGORIES":
            return {
                ...state,
                Categories: action.payload
            };
        default:
            return state;
    }
}


export default CategoriesReducer;

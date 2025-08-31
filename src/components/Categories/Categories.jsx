import { useEffect } from 'react';
import { useDispatch } from 'react-redux';


function Categories() {
    /* useEffect(() => {
        fetch("https://api.escuelajs.co/api/v1/categories")
            .then(response => response.json())
            .then(data => console.log(data))
            .catch(error => console.error("Error fetching categories:", error));
    }, []);
    all this logic moved to the categories reducer...the api call will be done there and the  dispatch will be used to update the state here*/

    // actions can dispatch plain objects...to dispatch functions we use redux-thunk

    let dispatch = useDispatch();
    dispatch(loadCategories());

    return (
        <h1>Categories</h1>
    );
}

export default Categories;

// the approach which we are using is correct but it is clustering the components.
// we can also achieve the same in the store file where the api call will
// be done and get the result and utilize the result.
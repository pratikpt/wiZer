import Axios from 'axios';

function headerWithToken() {
    return {
        Authorization: 'Token ' + '',
        'Content-Type': 'application/json',
    };
}

function headerWithoutToken() {
    return {
        'Content-Type': 'application/json',
    };
}

export function api(withToken = true) {
    return Axios.create({
        baseURL: 'https://localhost:3000',
        // baseURL: 'https://damp-bayou-61720.herokuapp.com',
        headers: withToken ? headerWithToken() : headerWithoutToken(),
    });
}

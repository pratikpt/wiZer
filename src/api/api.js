import Axios from 'axios';

function headerWithToken() {
    return {
        Authorization: 'Token ' + getAuthToken() || '',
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
        baseURL: 'https://' + getAppDomainURL(),
        headers: withToken ? headerWithToken() : headerWithoutToken(),
    });
}

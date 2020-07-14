import { api } from '../api/api';
import { apiError } from '../utils/utils';
import { GET_ALL_USERS } from '../constants/api-constants';

export function getAllUsers() {
    return api()
        .get(GET_ALL_USERS)
        .then(res => {
            return res.data.results;
        })
        .catch(error => {
            // return apiError(error);
        });
}
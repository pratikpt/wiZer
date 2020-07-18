import { api } from '../api/api';
import { GET_ALL_USERS } from '../constants/api-constants';

export function getAllUsers(reso, rej) {
    return api()
        .get(GET_ALL_USERS)
        .then(res => {
            // console.log(res.data, "ressss")
            reso(res.data);
        })
        .catch(error => {
        });
}
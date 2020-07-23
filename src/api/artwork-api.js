import { api } from '../api/api';
import { GET_ALL_USERS } from '../constants/api-constants';



export const getAllUsers = () => {
    // console.log("ressss")

    return api()
        .get(GET_ALL_USERS)


        .then(res => {
            console.log("ressss")
            console.log(res.data, "ressss")
            resolve(res.data);
        })
        .catch(error => {
        });
}
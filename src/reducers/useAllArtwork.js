import * as React from 'react';

export const useAllArtwork = () => {
    const [state, dispatch] = React.useReducer(
        (prevState, action) => {
            switch (action.type) {
                case 'FETCH_ALL_DATA':
                    return {
                        ...prevState,
                        // data: action.token,
                        isLoading: false,
                    };
            }
        },
        {
            isLoading: true,
            data: [],
            userToken: null,
        }
    );
    return [state, dispatch]
}

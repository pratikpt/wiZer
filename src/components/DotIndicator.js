import React from 'react';
import { View } from 'react-native';

const DotIndicator = ({ show, color, size, marginHorizontal, opacity }) => {
    return (
        <>
            {show ? (
                <View
                    style={{
                        alignSelf: 'center',
                        backgroundColor: color || '#888C8F',
                        height: size || 6,
                        width: size || 6,
                        borderRadius: size / 2 || 3,
                        marginHorizontal: marginHorizontal,
                        opacity: opacity,
                    }}
                />
            ) :
                null}
        </>
    );
};
export default DotIndicator;

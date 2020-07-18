import React, { useEffect, useState } from 'react';
import { View, TextInput, Animated, Platform } from 'react-native';

const TextLabel = ({ value, placeholder, setUsername, onChangeText, ...props }) => {

    return (
        <View
            style={{
                borderRadius: 15,
                borderWidth: 1,
                borderColor: '#D1D9DF',
                padding: '1.5%',
            }}>
            <TextInput
                {...props}
                style={{ margin: '1%', fontSize: 16, color: '#24242C' }}

                placeholder={placeholder}
                value={value}
                onChangeText={text => setUsername(text)}
            // onSubmitEditing={() => nextField.current.focus()}
            />
        </View>
    );
}

export default TextLabel

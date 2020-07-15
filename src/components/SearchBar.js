import React, { useState } from 'react'
import { Button, Text, View, Image, TouchableOpacity, TextInput, SafeAreaView, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'

export default function SearchBar() {
    const [state, setState] = useState('')
    return (
        <SafeAreaView>

            <LinearGradient
                colors={['#ff6a00', '#ff8b38', '#ffa05c']}
                style={{
                    borderRadius: 15,
                    // borderWidth: 1,
                    // borderColor: '#fff',
                    backgroundColor: '#f4511e',
                    padding: Platform.OS === 'ios' ? '1.5%' : 0,
                    marginHorizontal: '4%',
                    marginVertical: '2%'
                }}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                {/* <View
            style={{
                borderRadius: 15,
                borderWidth: 1,
                borderColor: '#fff',
                backgroundColor: '#f4511e',
                padding: '1.5%',
            }}> */}
                <TextInput
                    style={{ fontSize: 20, color: 'white', letterSpacing: 2, fontWeight: '900' }}
                    // style={{ margin: '1%', fontSize: 20, color: 'white', letterSpacing: 2, fontWeight: 'bold' }}
                    keyboardAppearance='dark'
                    placeholder="SEARCH. . ."
                    placeholderTextColor='white'
                    value={state}
                    onChangeText={(text) => setState(text)}
                />
                {/* </View> */}
            </LinearGradient>
        </SafeAreaView>
    )
}

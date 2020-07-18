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
                    marginVertical: '2%',
                    // borderColor: '#fff',
                    // borderWidth: 0.5
                }}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <TextInput
                    style={{ fontSize: 20, color: 'white', letterSpacing: 2, fontWeight: '900' }}
                    keyboardAppearance='dark'
                    placeholder="SEARCH. . ."
                    placeholderTextColor='white'
                    value={state}
                    onChangeText={(text) => setState(text)}
                />
            </LinearGradient>
        </SafeAreaView>
    )
}

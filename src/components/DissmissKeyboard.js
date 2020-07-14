import React from 'react'
import { Button, Text, TextInput, View, TouchableOpacity, Animated, StyleSheet, Pressed, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView } from 'react-native';

const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} >
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : ""}
            // style={{ flex: 1, paddingHorizontal: '4%', alignContent: 'center', justifyContent: 'center' }}
            style={{ flex: 1, alignContent: 'center', justifyContent: 'center' }}
        >

            {children}
        </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
);
export default DismissKeyboard
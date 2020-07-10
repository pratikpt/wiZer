import React from 'react'
import { Button, Text, TextInput, View, TouchableOpacity, Animated, StyleSheet, Pressed, TouchableWithoutFeedback, Keyboard, SafeAreaView } from 'react-native';

const UI = ({ children }) => (
    <SafeAreaView style={{ flex: 1, padding: '4%' }} >
        {children}
    </SafeAreaView>
);
export default UI
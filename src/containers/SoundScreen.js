import React from 'react'
import { TouchableOpacity, Text, View, Image, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import LottieView from 'lottie-react-native';

export default function SoundScreen() {
    return (
        <View style={{ flex: 1 }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}>
                <LottieView style={{ flex: 1 }} source={require('../assets/coming-soon.json')} loop autoPlay />
            </View>
        </View>
    )
}

import React from 'react'
import { Text, View } from 'react-native';
import LottieView from 'lottie-react-native';
import UI from './UI';

export default function Splash() {
    return (
        <UI>
            <LottieView source={require('../assets/kungfu.json')} loop autoPlay />
        </UI>
    );
}

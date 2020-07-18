import React from 'react'
import { SafeAreaView, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'

const UI = ({ children, color, padding }) => (
    // <LinearGradient
    //     colors={['#f4511e', 'white']}
    //     style={styles.container}
    //     start={{ x: 0, y: 0 }}
    //     end={{ x: 1, y: 1 }}
    // >
    <SafeAreaView style={{ flex: 1, backgroundColor: color }} >
        <View style={{ paddingHorizontal: '4%' }}>
            {/* <View style={{ paddingHorizontal: '4%' }}> */}
            {children}
        </View>
    </SafeAreaView>
    // </LinearGradient>
);
export default UI
const styles = StyleSheet.create({
    container: {
        flex: 1,
        // alignItems: 'center',
        // justifyContent: 'center',
    },
})
import React, { Component, useState, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Animated, TouchableWithoutFeedback } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';
import LottieView from 'lottie-react-native';
import Swiper from 'react-native-swiper'
import TextAnimator from '../components/TextAnimator';
import { dimensions } from '../utils/styles';

const styles = StyleSheet.create({
    TouchableOpacityStyle: {
        position: 'absolute',
        width: 56,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        right: 28,
        bottom: 28,
        shadowOffset: { width: 0, height: 2 },
        shadowColor: 'grey',
        shadowOpacity: 1.0,
        backgroundColor: '#f4511e',
        borderRadius: 25
    },
    FloatingButtonStyle: {
        resizeMode: 'contain',
        width: 50,
        height: 50,
    },
    wrapper: {
    },
    slide1: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#eb4034',
    },
    slide2: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    slide3: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    slide4: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'purple'
    },
    text: {
        color: '#6e6c6b',
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 3,
        opacity: 0.6,
        shadowColor: 'yellow',
        shadowOffset: { width: 5, height: 5 }

    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    burgerButton: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 100,
        height: 100,
        paddingVertical: 20,
        borderRadius: 50,
        backgroundColor: 'green'
    },
    inner: {
        width: '60%',
        height: 10,
        borderRadius: 10,
        backgroundColor: 'black'
    },
    containerStyle: {
        bottom: dimensions.fullHeight * 0.30
    },
    textStyle: {
        fontSize: 28,
        fontWeight: 'bold',
        fontFamily: 'Menlo',
        marginBottom: 14,
        opacity: 0.7,
        color: '#696930',
    },
    textStyle4: {
        fontSize: 28,
        fontWeight: 'bold',
        fontFamily: 'Menlo',
        marginBottom: 14,
        opacity: 0.7,
        color: '#fff',
    }

})

const SwiperComponent = ({ navigation }) => {

    const _onFinish = () => {
        // Alert.alert('Animation', 'It is done!');
    };

    return (
        <Swiper style={styles.wrapper} showsButtons={false} showsPagination loop={false} horizontal={false} activeDot={<View style={{ backgroundColor: 'black', width: 8, height: 8, borderRadius: 4, margin: 3 }} />}>
            <View style={styles.slide1}>
                <LottieView source={require('../assets/india.json')} loop autoPlay />
                {/* <LottieView source={require('../assets/kungfu.json')} loop autoPlay /> */}
                <TextAnimator
                    content='Lets spread wisdom the new way'
                    textStyle={styles.textStyle4}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide2}>
                <LottieView source={require('../assets/cooking.json')} loop autoPlay />
                <TextAnimator
                    content='Make learning interesting'
                    textStyle={styles.textStyle}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide3}>
                <LottieView source={require('../assets/creativity.json')} loop autoPlay />
                <TextAnimator
                    content='Pour out your creativity'
                    textStyle={styles.textStyle}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide4}>
                <LottieView source={require('../assets/maintenance.json')} loop autoPlay />
                <TextAnimator
                    content='Lets get wiZer'
                    textStyle={styles.textStyle4}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
                <TouchableOpacity style={styles.TouchableOpacityStyle} onPress={() => navigation.navigate('SignIn')}>
                    <Icon name="arrowright" size={30} color="#fff" />
                </TouchableOpacity>
            </View>
        </Swiper>
    )
}
export default SwiperComponent
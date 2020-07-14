import React, { Component, useState, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Animated, TouchableWithoutFeedback } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';
import LottieView from 'lottie-react-native';
import Swiper from 'react-native-swiper'
import TextAnimator from '../components/TextAnimator';

const styles = StyleSheet.create({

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
    containerStyle: {},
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

const NewArt = ({ navigation }) => {

    const _onFinish = () => {
        // Alert.alert('Animation', 'It is done!');
    };

    return (
        <Swiper style={styles.wrapper} showsButtons={false} showsPagination loop={false} horizontal={false} activeDot={<View style={{ backgroundColor: 'black', width: 8, height: 8, borderRadius: 4, margin: 3 }} />}>
            <View style={styles.slide1}>
                <TextAnimator
                    content='Spread wisdom the new way'
                    textStyle={styles.textStyle4}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide2}>
                <TextAnimator
                    content='Make learning interesting'
                    textStyle={styles.textStyle}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide3}>
                <TextAnimator
                    content='Pour out your creativity'
                    textStyle={styles.textStyle}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide4}>
                <TextAnimator
                    content='Lets get wiZer'
                    textStyle={styles.textStyle4}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
        </Swiper>
    )
}
export default NewArt
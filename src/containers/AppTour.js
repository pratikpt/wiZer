import React, { Component } from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';

import Swiper from 'react-native-swiper'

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
    wrapper: {},
    slide1: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#9DD6EB'
    },
    slide2: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#97CAE5'
    },
    slide3: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#92BBD9'
    },
    slide4: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#92BBA4'
    },
    text: {
        color: '#fff',
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 3,
    }
})

const SwiperComponent = ({ navigation }) => {
    return (
        <Swiper style={styles.wrapper} showsButtons={false} showsPagination loop={false} horizontal={false}>
            <View style={styles.slide1}>
                <Text style={styles.text}>Spread widom the {`\n`}new way</Text>
            </View>
            <View style={styles.slide2}>
                <Text style={styles.text}>Make learning {`\n`}cooler</Text>
            </View>
            <View style={styles.slide3}>
                <Text style={styles.text}>Pour out your {`\n`}creativity</Text>
            </View>
            <View style={styles.slide4}>
                <Text style={styles.text}>Let's get {`\n`}wiZer {`\n`}🚀</Text>

                <TouchableOpacity style={styles.TouchableOpacityStyle} onPress={() => navigation.navigate('SignIn')}>
                    <Icon name="arrowright" size={30} color="#900" />
                </TouchableOpacity>
            </View>
        </Swiper>
    )
}
export default SwiperComponent
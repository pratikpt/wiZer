import React, { useState, useEffect, useContext, useRef } from 'react'
import { AuthContext } from '../Routes';
import { Button, Text, View, TouchableOpacity, Animated, StyleSheet, Pressed, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, SafeAreaView } from 'react-native';
import TextLabel from '../components/TextLabel';
import DismissKeyboard from '../components/DissmissKeyboard';
import CustomText from '../components/CustomText';
import UI from '../components/UI';
import { TextInput } from 'react-native-paper';
import axios from 'axios'

const SignIn = () => {

    const { signIn } = useContext(AuthContext);
    const [showPassword, setShowPassword] = useState(true)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const nextField = useRef(null);

    const signUp = (data) => {
        // axios.post('https://serene-waters-13545.herokuapp.com/users/add', data)
        //     .then(function (response) {
        //     })
        //     .catch(function (error) {
        //         // handle error
        //         console.log(error);
        //     })


        fetch('https://serene-waters-13545.herokuapp.com/users/add', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(async (data) => {
                try {
                    console.log("dadadaa", data)

                    //  await AsyncStorage.setItem('token',data.token)
                    //  props.navigation.replace("home")
                } catch (e) {
                    console.log("error hai", e)
                    Alert(e)
                }
            })


    }

    const fadeAnim = useRef(new Animated.Value(1)).current;


    const fadeIn = () => {
        setShowPassword(true)
        // Will change fadeAnim value to 1 in 5 seconds
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,

        }).start();
    };

    const fadeOut = () => {
        setShowPassword(false)

        // Will change fadeAnim value to 0 in 5 seconds
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 700,
            useNativeDriver: true,
        }).start();
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <DismissKeyboard>
                <View style={{ paddingHorizontal: '4%' }}>
                    <View
                        style={{
                            // borderRadius: 15,
                            // borderWidth: 1,
                            // borderColor: '#f4511e',
                            // padding: '1.5%',
                        }}>
                        <TextInput
                            mode='outlined'
                            style={{ margin: '1%', fontSize: 20, color: '#24242C' }}
                            keyboardAppearance='dark'
                            label="Name/E-mail"
                            value={username}
                            selectionColor='#f4511e'

                            onChangeText={(text) => setUsername(text)}
                            onSubmitEditing={() => nextField.current.focus()}
                        />
                    </View>
                    <View style={{ marginBottom: '5%' }} />
                    <Animated.View
                        style={
                            {
                                // borderRadius: 15,
                                // borderWidth: 1,
                                // borderColor: '#f4511e',
                                // padding: '1.5%',
                                opacity: fadeAnim, // Bind opacity to animated value
                            }
                        }
                    >

                        <TextInput
                            mode='outlined'
                            label="Password"
                            value={password}
                            selectionColor='#f4511e'
                            underlineColor='blue'
                            placeholderTextColor='#f4511e'
                            keyboardAppearance='dark'
                            ref={nextField}
                            textContentType='newPassword'
                            secureTextEntry
                            returnKeyType='done'
                            style={{ margin: '1%', fontSize: 20, color: '#24242C' }}
                            onSubmitEditing={() => signIn({ username, password })}
                            onChangeText={(text) => setPassword(text)}
                        />
                    </Animated.View>
                    {/* <TextLabel
                placeholder="Username/E-mail"
                value={username}
                setUsername={() => setUsername()}
            // onChangeText={(text) => setUsername(text)}
            // onSubmitEditing={() => nextField.current.focus()}
            /> */}
                    <TouchableOpacity style={{ marginTop: '4%', alignSelf: 'flex-end' }} onPress={showPassword ? fadeOut : fadeIn}>
                        <CustomText
                            text={showPassword ? "Login as Guest?" : "Already a member?"}
                            alignSelf='flex-end'
                            margin='4%'
                            textAlign='center'

                        />
                    </TouchableOpacity>
                </View>
            </DismissKeyboard>
            <TouchableOpacity style={{ alignSelf: 'center' }} onPress={() => signIn({ username, password })}>
                <CustomText
                    text="Sign in"
                    alignSelf='center'
                    margin='4%'
                    textAlign='center'
                    size={24}
                    color='#6707ee'
                />
            </TouchableOpacity>
        </SafeAreaView>
    );
}
export default SignIn

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    fadingText: {
        fontSize: 28,
        textAlign: "center",
        margin: 10
    },
    buttonRow: {
        flexDirection: "row",
        marginVertical: 16
    }
});
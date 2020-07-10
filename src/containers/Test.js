import React from 'react'
import { AuthContext } from '../Routes';
import { Button, Text, View } from 'react-native';
import Back from "../assets/settings"
import UI from '../components/UI';

const Test = () => {

    return (
        <UI>
            <Text>Testing</Text>
            <Back />
            <Back />
            <Back />
        </UI>
    );
}
export default Test
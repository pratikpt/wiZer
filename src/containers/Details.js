import React from 'react'
import { Button, Text, View } from 'react-native';
import UI from '../components/UI';

const Details = ({ route, navigation }) => {
    const { item } = route.params;
    return (
        <UI color='#fff'>
            <Text>Testing {item}</Text>
        </UI>
    );
}
export default Details
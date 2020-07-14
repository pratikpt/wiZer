import React from 'react'
import { TouchableOpacity, Text, View, Image, FlatList, StyleSheet, } from 'react-native';
import UI from '../components/UI';
import CustomText from '../components/CustomText';
import ArtThumbnail from '../components/ArtThumbnail';
import AppHeader from '../components/AppHeader';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Home = ({ navigation }) => {

    return (
        <UI>
            {/* <UI color='black'> */}
            <AppHeader user textColor='black' />
            <ArtThumbnail
                data={DATA}
            />
            <TouchableOpacity style={styles.TouchableOpacityStyle} onPress={() => navigation.navigate('NewArt')} hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}>
                <Icon name="fiber-new" size={50} color="#fff" />
            </TouchableOpacity>
        </UI>
    );
}
export default Home

const DATA = [
    {
        id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
        name: 'Tony Stark',
        upvote: 1,
        downvote: 1,
        verified: true
    },
    {
        id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
        name: 'Arjun Kapoor',
        upvote: 100,
        downvote: 100,
        verified: true
    },
    {
        id: '58694a0f-3da1-471f-bd96-145571e29d72',
        name: 'Amitabh Bachan',
        upvote: 100,
        downvote: 100,
        verified: false
    },
    {
        id: 'bd7acbea-zc1b1-46c2-aed5-3ad53abb28ba',
        name: 'Hulk',
        upvote: 100,
        downvote: 100,
        verified: false
    },
    {
        id: '3ac68afcz-c605-48d3-a4f8-fbd91aa97f63',
        name: 'Jeremy Trump',
        upvote: 100,
        downvote: 100,
        verified: false
    },
    {
        id: '582694a0f-3da1-471fz-bd96-145571e29d72',
        name: 'Paul Sam',
        upvote: 100,
        downvote: 100,
        verified: true
    },
];

const styles = StyleSheet.create({
    TouchableOpacityStyle: {
        position: 'absolute',
        // width: 45,
        // height: 45,
        // borderRadius: 10,
        // backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        // alignContent: 'center',
        // alignSelf: 'center',
        right: 20,
        bottom: 70,
        shadowOffset: { width: 0, height: 2 },
        shadowColor: 'grey',
        shadowOpacity: 1.0,
        // backgroundColor: '#f4511e',
        // borderRadius: 25,
    },

})
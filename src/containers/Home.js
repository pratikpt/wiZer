import React, { useEffect, useState } from 'react'
import { TouchableOpacity, Text, View, Image, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import UI from '../components/UI';
import CustomText from '../components/CustomText';
import ArtThumbnail from '../components/ArtThumbnail';
import AppHeader from '../components/AppHeader';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAllArtwork } from '../reducers/useAllArtwork';
import axios from 'axios'
import LottieView from 'lottie-react-native';
import { getAllUsers } from '../api/artwork-api';

const Home = ({ navigation }) => {
    const [state, dispatch] = useAllArtwork()
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {

        // axios.get('https://damp-bayou-61720.herokuapp.com/art/')
        axios.get('http://10.0.2.2:3000/art/')
            .then(function (response) {
                setData(response.data)
                setLoading(false)
            })
            .catch(function (error) {
                // handle error
                setLoading(false)

                console.log(error);
            })

        // const re = getAllUsers();
        // console.log("asynchronous logging has val:", re)
    }, [])
    return (
        <>

            <AppHeader user textColor='black' />

            {
                loading ?
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}>
                        <LottieView style={{ flex: 1 }} source={require('../assets/loading.json')} loop autoPlay />
                    </View>
                    :

                    Array.isArray(data) && data.length ?

                        <ArtThumbnail
                            data={data}
                        />
                        :
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}>
                            <LottieView style={{ flex: 1 }} source={require('../assets/emptyState.json')} loop autoPlay />
                        </View>
            }
            <TouchableOpacity style={styles.TouchableOpacityStyle} onPress={() => navigation.navigate('NewArt')} hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}>
                <Icon name="fiber-new" size={50} color="#fff" />
            </TouchableOpacity>
        </>
    );
}
export default Home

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
        right: 28,
        bottom: 28,
        shadowOffset: { width: 0, height: 2 },
        shadowColor: 'grey',
        shadowOpacity: 1.0,
        // backgroundColor: '#f4511e',
        // borderRadius: 25,
    },

})
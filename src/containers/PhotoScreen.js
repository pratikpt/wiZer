import React, { useEffect, useState } from 'react'
import { TouchableOpacity, Text, View, Image, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import ArtThumbnail from '../components/ArtThumbnail';
import { useAllArtwork } from '../reducers/useAllArtwork';
import axios from 'axios'
import LottieView from 'lottie-react-native';

const PhotoScreen = ({ navigation }) => {

    const [state, dispatch] = useAllArtwork()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    // useEffect(() => {

    //     const fetchData = async () => {
    //         const result = await axios.get(
    //             'https://serene-waters-13545.herokuapp.com/users/',
    //         );
    //         setLoading(false)
    //         setData(result.data);
    //     };

    //     fetchData();
    // }, [])

    useEffect(() => {

        axios.get('https://serene-waters-13545.herokuapp.com/users/')
            .then(function (response) {
                setData(response.data)
                setLoading(false)
            })
            .catch(function (error) {
                // handle error
                setLoading(false)

                console.log(error);
            })

    }, [])

    return (
        <View style={{ flex: 1 }}>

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
                        <LottieView style={{ flex: 1 }} source={require('../assets/emptyState.json')} loop autoPlay />
            }
        </View>
    );
}
export default PhotoScreen
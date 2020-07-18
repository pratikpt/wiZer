import React, { useEffect, useState } from 'react'
import { TouchableOpacity, Text, View, Image, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import UI from '../components/UI';
import CustomText from '../components/CustomText';
import ArtThumbnail from '../components/ArtThumbnail';
import AppHeader from '../components/AppHeader';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAllArtwork } from '../reducers/useAllArtwork';
import axios from 'axios'
import DismissKeyboard from '../components/DissmissKeyboard';
import SearchBar from '../components/SearchBar';
import LottieView from 'lottie-react-native';

const ArtScreen = ({ navigation }) => {

    const [state, dispatch] = useAllArtwork()
    const [data, setData] = useState(null)
    useEffect(() => {

        const fetchData = async () => {
            const result = await axios(
                'https://damp-bayou-61720.herokuapp.com/users/',
            );

            setData(result.data);
        };

        fetchData();
    }, [])

    return (
        <View style={{ flex: 1 }}>

            {Array.isArray(data) && data.length ?

                <ArtThumbnail
                    data={data}
                />
                :
                <LottieView style={{ flex: 1 }} source={require('../assets/emptyState.json')} loop autoPlay />
            }
        </View>
    );
}
export default ArtScreen
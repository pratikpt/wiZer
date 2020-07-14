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

const Explore = ({ navigation }) => {
    const [state, dispatch] = useAllArtwork()
    const [data, setData] = useState([])
    useEffect(() => {
        axios.get('http://localhost:3000/users/')
            .then(function (response) {
                setData(response.data)
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
    }, [])
    return (
        <>
            {/* <DismissKeyboard> */}
            <SearchBar />
            <ArtThumbnail
                data={data}
            />
            {/* </DismissKeyboard> */}
        </>
    );
}
export default Explore
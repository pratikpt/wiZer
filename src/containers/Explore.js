import React, { useEffect, useState } from 'react'
import { TouchableOpacity, Text, View, Image, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform } from 'react-native';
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
import { ExploreTabs } from '../Routes';

const Explore = ({ navigation }) => {
    const [state, dispatch] = useAllArtwork()
    const [data, setData] = useState([])
    useEffect(() => {

        const fetchData = async () => {
            const result = await axios(
                'http://localhost:3000/users/',
            );

            setData(result.data);
        };

        fetchData();
    }, [])
    return (
        <>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} >
                <>
                    <SearchBar />
                    <ExploreTabs />

                </>
            </TouchableWithoutFeedback>
        </>
    );
}
export default Explore
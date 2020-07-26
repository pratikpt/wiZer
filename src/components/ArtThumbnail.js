import React, { useState } from "react";
import { FlatList, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View, SafeAreaView, ImageBackground } from "react-native";
import Ionicons from 'react-native-vector-icons/AntDesign';
import Stars from 'react-native-vector-icons/MaterialIcons';
import Swiper from 'react-native-swiper'
import { useNavigation } from '@react-navigation/native';
import DotIndicator from "./DotIndicator";
import CustomText from "./CustomText";
import LottieView from 'lottie-react-native';
import Video, { FilterType } from 'react-native-video';
import { VideoPlayer } from "../containers/VideoScreen";

const Item = ({ data, onPress }) => {
    return (
        <View style={styles.item} >
            {/* <LottieView style={{ flex: 1, width: '100%', height: '100%' }} source={require('../assets/coming-soon.json')} loop autoPlay /> */}
            <Image source={require('../assets/books.jpg')} style={{ height: 300, width: '100%', borderTopLeftRadius: 20, borderTopRightRadius: 20 }} resizeMode='cover' />
            {/* <Image source={require('../assets/hosp.jpg')} style={{ width: '100%', borderTopLeftRadius: 20, borderTopRightRadius: 20 }} resizeMode='cover' /> */}
            {/* <View style={{ borderRadius: 20 }}> */}
            {/* <View style={{ height: '100%', width: '100%', borderRadius: 20 }}>
                <VideoPlayer repeat={true} videoz={require('../assets/mountains.mp4')} />
            </View> */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: '2%', marginHorizontal: '2%', flexWrap: 'wrap' }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 0.8 }}>
                    <TouchableOpacity onPress={onPress}>
                        <CustomText
                            text={data.username}
                            marginVertical='2%'
                            color='#fff'
                            size={26}
                            numberOfLines={1}
                            ellipsizeMode='tail'
                            textWrap
                        />
                        {/* <Text style={styles.name}>{data.username}</Text> */}
                    </TouchableOpacity>
                    {data.verified &&
                        <Stars name='stars' size={18} style={{ alignSelf: 'center', marginLeft: '2%' }} color='#fff' />
                    }
                    {true &&
                        <>
                            <DotIndicator show color='#fff' marginHorizontal='3%' />
                            <TouchableOpacity onPress={() => { }}>
                                <CustomText text='follow' size={19} color='#fff' />
                            </TouchableOpacity>
                        </>
                    }
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                    <TouchableOpacity onPress={() => { }} style={{ alignItems: 'center', marginRight: 10 }} >
                        <Ionicons name='caretup' size={24} style={{ alignSelf: 'center' }} color='#58ff52' />
                        <Text style={{ fontSize: 12, color: '#fff' }}>{data.upvote}k</Text>
                    </TouchableOpacity>
                    {/* <TouchableOpacity onPress={() => { }} style={{ marginHorizontal: '2%', alignItems: 'center' }}> */}
                    <TouchableOpacity onPress={() => { }} style={{ alignItems: 'center' }}>
                        <Text style={{ fontSize: 12, color: '#fff' }}>{data.downvote}k</Text>
                        <Ionicons name='caretdown' size={24} style={{ alignSelf: 'center' }} color='#ff5252' />

                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
};

const ArtThumbnail = ({ data }) => {
    const navigation = useNavigation();
    const [selectedId, setSelectedId] = useState(null);
    // console.log(data)
    const renderItem = ({ item }) => (
        <Item
            data={item}
            onPress={() => {
                navigation.navigate('Details', {
                    data: item,
                })
            }}
        />
    );

    return (
        <FlatList
            key={item => item._id}
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item._id}
            extraData={selectedId}
        />
    );
}

const styles = StyleSheet.create({
    backgroundVideo: {
        // flex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        // borderRadius: 10
    },
    container: {
        // flex: 1,
        // marginTop: StatusBar.currentHeight || 0,
    },
    item: {
        backgroundColor: 'black',
        // padding: 20,
        marginVertical: '2%',
        borderRadius: 20,
        borderWidth: 0.6,
        borderColor: 'grey',
        shadowColor: "grey",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.36,
        shadowRadius: 6.68,

        elevation: 5,
        marginHorizontal: '4%'
    },
    name: {
        fontSize: 28,
        marginVertical: '2%',
        color: '#fff'
    },
});

export default ArtThumbnail;

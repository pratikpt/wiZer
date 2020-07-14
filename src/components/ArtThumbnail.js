import React, { useState } from "react";
import { FlatList, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View, SafeAreaView, ImageBackground } from "react-native";
import Ionicons from 'react-native-vector-icons/AntDesign';
import Stars from 'react-native-vector-icons/MaterialIcons';
import Swiper from 'react-native-swiper'
import { useNavigation } from '@react-navigation/native';
import DotIndicator from "./DotIndicator";
import CustomText from "./CustomText";

const Item = ({ data, onPress }) => {
    return (
        <TouchableOpacity style={styles.item} onPress={onPress}>
            <Image source={require('../assets/hosp.jpg')} style={{ width: '100%', borderTopLeftRadius: 20, borderTopRightRadius: 20 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.name}>{data.name}</Text>
                    {data.verified &&
                        <Stars name='stars' size={18} style={{ alignSelf: 'center', marginLeft: '2%' }} color='#fff' />
                    }
                    {true &&
                        <>
                            <DotIndicator show color='#fff' marginHorizontal='2%' />
                            <TouchableOpacity onPress={() => { }}>
                                <CustomText text='Follow' size={20} color='#fff' />
                            </TouchableOpacity>
                        </>
                    }
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                    <TouchableOpacity onPress={() => { }} style={{ alignItems: 'center' }} >
                        <Ionicons name='caretup' size={24} style={{ alignSelf: 'center' }} color='#58ff52' />
                        <Text style={{ fontSize: 12, color: '#fff' }}>{data.upvote}k</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { }} style={{ marginHorizontal: '2%', alignItems: 'center' }}>
                        <Text style={{ fontSize: 12, color: '#fff' }}>{data.downvote}k</Text>
                        <Ionicons name='caretdown' size={24} style={{ alignSelf: 'center' }} color='#ff5252' />

                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    )
};

const ArtThumbnail = ({ data }) => {
    const navigation = useNavigation();
    const [selectedId, setSelectedId] = useState(null);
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
        <SafeAreaView style={styles.container}>
            {/* <View style={{ flex: 1 }}> */}
            <View style={{ marginBottom: 100 }} >
                <FlatList
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    extraData={selectedId}
                />
                {/* <View style={{ marginBottom: 100 }} /> */}

            </View>
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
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

        elevation: 15,
    },
    name: {
        fontSize: 28,
        marginVertical: '2%',
        color: '#fff'
    },
});

export default ArtThumbnail;

import React from 'react'
import { Button, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import CustomText from './CustomText';
import { useNavigation } from '@react-navigation/native';

const AppHeader = ({ textColor }) => {
    const navigation = useNavigation();

    return (
        <SafeAreaView>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: '2%', paddingHorizontal: '4%' }}>
                <CustomText
                    text='wiZer'
                    fontFamily='Menlo'
                    letterSpacing={5}
                    size={30}
                    weight='500'
                    color={textColor}
                />
                <TouchableOpacity onPress={() => navigation.navigate('Settings')} hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}>
                    <Image
                        source={require('../assets/wizer.png')}
                        style={{
                            height: 40,
                            width: 40,
                            alignSelf: 'center',
                            borderRadius: 20,
                        }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}
export default AppHeader
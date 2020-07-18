import React, { useState } from 'react'
import { AuthContext } from '../Routes';
import { TouchableOpacity, Text, View, Image, StyleSheet } from 'react-native';
import UI from '../components/UI';
import { dimensions } from '../utils/styles';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';
import ImagePicker from 'react-native-image-crop-picker';

const Settings = ({ navigation }) => {
    const { signOut } = React.useContext(AuthContext);
    const [loadingImage, setLoadingImage] = useState(false)
    const [profilePic, setProfilePic] = useState(null)


    const pickSingle = () => {

        ImagePicker.openPicker({
            width: 500,
            height: 500,
            cropping: true,
            cropperCircleOverlay: true,
            sortOrder: 'none',
            compressImageMaxWidth: 1000,
            compressImageMaxHeight: 1000,
            compressImageQuality: 1,
            compressVideoPreset: 'MediumQuality',
            includeExif: true,
            cropperStatusBarColor: 'white',
            cropperToolbarColor: 'white',
            cropperActiveWidgetColor: 'white',
            cropperToolbarWidgetColor: '#3498DB',
        })
            .then((image) => {
                setProfilePic({
                    uri: image.path,
                    width: image.width,
                    height: image.height,
                    mime: image.mime,

                });
            })
            .catch((e) => {
                console.log(e);
                Alert.alert(e.message ? e.message : e);
            });
    }
    return (
        <UI>
            <View
                style={styles.container}>
                <View style={styles.imageContainer}>
                    <Image source={profilePic ? profilePic : require('../assets/social-media.png')} style={styles.imageContainer} />
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => pickSingle()}
                    >
                        <Icon name='edit' size={24} color='black' />
                    </TouchableOpacity>
                </View>

                {loadingImage ? <View
                    style={{
                        justifyContent: "center",
                        alignItems: "center",
                        alignSelf: "center",
                        height: "40%",
                        width: "40%"
                    }}
                >
                    <LottieView
                        style={{
                            height: "100%",
                            width: "100%"
                        }}
                        source={require("../assets/loading.json")}
                        loop={true}
                        autoPlay
                    />
                </View> : null}
                <TouchableOpacity onPress={signOut} style={{}}>
                    <Text>Sign out</Text>
                </TouchableOpacity>

            </View>

        </UI>
    );
}
export default Settings

const profileImageWidth = dimensions.fullHeight * 0.10;

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        alignItems: "center",
        flexDirection: "column"
    },
    imageContainer: {
        width: profileImageWidth,
        height: profileImageWidth,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        margin: "5%",
        borderRadius: 30
    },
    editButton: {
        borderRadius: profileImageWidth / 2.5 / 2,
        borderColor: "#FFFF",
        borderWidth: 3,
        width: profileImageWidth / 2.9,
        height: profileImageWidth / 2.9,
        backgroundColor: "#E7ECEE",
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        bottom: -10,
        right: -10
    },
    editButtonImage: {
        width: profileImageWidth / 2.9 / 3.5,
        height: profileImageWidth / 2.9 / 3.5,
        justifyContent: "center"
    },
});
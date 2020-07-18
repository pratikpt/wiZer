import React, { Component, useState, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Animated, TouchableWithoutFeedback } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';
import LottieView from 'lottie-react-native';
import Swiper from 'react-native-swiper'
import TextAnimator from '../components/TextAnimator';

const styles = StyleSheet.create({

    wrapper: {
    },
    slide1: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#eb4034',
    },
    slide2: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    slide3: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    slide4: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'purple'
    },
    text: {
        color: '#6e6c6b',
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 3,
        opacity: 0.6,
        shadowColor: 'yellow',
        shadowOffset: { width: 5, height: 5 }

    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    burgerButton: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 100,
        height: 100,
        paddingVertical: 20,
        borderRadius: 50,
        backgroundColor: 'green'
    },
    inner: {
        width: '60%',
        height: 10,
        borderRadius: 10,
        backgroundColor: 'black'
    },
    containerStyle: {},
    textStyle: {
        fontSize: 28,
        fontWeight: 'bold',
        fontFamily: 'Menlo',
        marginBottom: 14,
        opacity: 0.7,
        color: '#696930',
    },
    textStyle4: {
        fontSize: 28,
        fontWeight: 'bold',
        fontFamily: 'Menlo',
        marginBottom: 14,
        opacity: 0.7,
        color: '#fff',
    }

})

const NewArt = ({ navigation }) => {

    const _onFinish = () => {
        // Alert.alert('Animation', 'It is done!');
    };

    return (
        <Swiper style={styles.wrapper} showsButtons={false} showsPagination loop={false} horizontal={false} activeDot={<View style={{ backgroundColor: 'black', width: 8, height: 8, borderRadius: 4, margin: 3 }} />}>
            <View style={styles.slide1}>
                <TextAnimator
                    content='Spread wisdom the new way'
                    textStyle={styles.textStyle4}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide2}>
                <TextAnimator
                    content='Make learning interesting'
                    textStyle={styles.textStyle}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide3}>
                <TextAnimator
                    content='Pour out your creativity'
                    textStyle={styles.textStyle}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
            <View style={styles.slide4}>
                <TextAnimator
                    content='Lets get wiZer'
                    textStyle={styles.textStyle4}
                    style={styles.containerStyle}
                    duration={500}
                    onFinish={_onFinish}
                />
            </View>
        </Swiper>
    )
}
export default NewArt

// import React, { Component } from 'react';
// import { Alert, Image, NativeModules, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import Video from 'react-native-video';
// import ImagePicker from 'react-native-image-crop-picker';

// // var ImagePicker = NativeModules.ImageCropPicker;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     button: {
//         backgroundColor: 'blue',
//         marginBottom: 10,
//     },
//     text: {
//         color: 'white',
//         fontSize: 20,
//         textAlign: 'center',
//     },
// });

// export default class App extends Component {
//     constructor() {
//         super();
//         this.state = {
//             image: null,
//             images: null,
//         };
//     }

//     pickSingleWithCamera(cropping, mediaType = 'photo') {
//         ImagePicker.openCamera({
//             cropping: cropping,
//             width: 500,
//             height: 500,
//             includeExif: true,
//             mediaType,
//         })
//             .then((image) => {
//                 console.log('received image', image);
//                 this.setState({
//                     image: {
//                         uri: image.path,
//                         width: image.width,
//                         height: image.height,
//                         mime: image.mime,
//                     },
//                     images: null,
//                 });
//             })
//             .catch((e) => alert(e));
//     }

//     pickSingleBase64(cropit) {
//         ImagePicker.openPicker({
//             width: 300,
//             height: 300,
//             cropping: cropit,
//             includeBase64: true,
//             includeExif: true,
//         })
//             .then((image) => {
//                 console.log('received base64 image');
//                 this.setState({
//                     image: {
//                         uri: `data:${image.mime};base64,` + image.data,
//                         width: image.width,
//                         height: image.height,
//                     },
//                     images: null,
//                 });
//             })
//             .catch((e) => alert(e));
//     }

//     cleanupImages() {
//         ImagePicker.clean()
//             .then(() => {
//                 console.log('removed tmp images from tmp directory');
//             })
//             .catch((e) => {
//                 alert(e);
//             });
//     }

//     cleanupSingleImage() {
//         let image =
//             this.state.image ||
//             (this.state.images && this.state.images.length
//                 ? this.state.images[0]
//                 : null);
//         console.log('will cleanup image', image);

//         ImagePicker.cleanSingle(image ? image.uri : null)
//             .then(() => {
//                 console.log(`removed tmp image ${image.uri} from tmp directory`);
//             })
//             .catch((e) => {
//                 alert(e);
//             });
//     }

//     cropLast() {
//         if (!this.state.image) {
//             return Alert.alert(
//                 'No image',
//                 'Before open cropping only, please select image'
//             );
//         }

//         ImagePicker.openCropper({
//             path: this.state.image.uri,
//             width: 200,
//             height: 200,
//         })
//             .then((image) => {
//                 console.log('received cropped image', image);
//                 this.setState({
//                     image: {
//                         uri: image.path,
//                         width: image.width,
//                         height: image.height,
//                         mime: image.mime,
//                     },
//                     images: null,
//                 });
//             })
//             .catch((e) => {
//                 console.log(e);
//                 Alert.alert(e.message ? e.message : e);
//             });
//     }

//     pickSingle(cropit, circular = false, mediaType) {
//         ImagePicker.openPicker({
//             width: 500,
//             height: 500,
//             cropping: cropit,
//             cropperCircleOverlay: circular,
//             sortOrder: 'none',
//             compressImageMaxWidth: 1000,
//             compressImageMaxHeight: 1000,
//             compressImageQuality: 1,
//             compressVideoPreset: 'MediumQuality',
//             includeExif: true,
//             cropperStatusBarColor: 'white',
//             cropperToolbarColor: 'white',
//             cropperActiveWidgetColor: 'white',
//             cropperToolbarWidgetColor: '#3498DB',
//         })
//             .then((image) => {
//                 console.log('received image', image);
//                 this.setState({
//                     image: {
//                         uri: image.path,
//                         width: image.width,
//                         height: image.height,
//                         mime: image.mime,
//                     },
//                     images: null,
//                 });
//             })
//             .catch((e) => {
//                 console.log(e);
//                 Alert.alert(e.message ? e.message : e);
//             });
//     }

//     pickMultiple() {
//         ImagePicker.openPicker({
//             multiple: true,
//             waitAnimationEnd: false,
//             sortOrder: 'desc',
//             includeExif: true,
//             forceJpg: true,
//         })
//             .then((images) => {
//                 this.setState({
//                     image: null,
//                     images: images.map((i) => {
//                         console.log('received image', i);
//                         return {
//                             uri: i.path,
//                             width: i.width,
//                             height: i.height,
//                             mime: i.mime,
//                         };
//                     }),
//                 });
//             })
//             .catch((e) => alert(e));
//     }

//     scaledHeight(oldW, oldH, newW) {
//         return (oldH / oldW) * newW;
//     }

//     renderVideo(video) {
//         console.log('rendering video');
//         return (
//             <View style={{ height: 300, width: 300 }}>
//                 <Video
//                     source={{ uri: video.uri, type: video.mime }}
//                     style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
//                     rate={1}
//                     paused={false}
//                     volume={1}
//                     muted={false}
//                     resizeMode={'cover'}
//                     onError={(e) => console.log(e)}
//                     onLoad={(load) => console.log(load)}
//                     repeat={true}
//                 />
//             </View>
//         );
//     }

//     renderImage(image) {
//         return (
//             <Image
//                 style={{ width: 300, height: 300, resizeMode: 'contain' }}
//                 source={image}
//             />
//         );
//     }

//     renderAsset(image) {
//         if (image.mime && image.mime.toLowerCase().indexOf('video/') !== -1) {
//             return this.renderVideo(image);
//         }

//         return this.renderImage(image);
//     }

//     render() {
//         return (
//             <View style={styles.container}>
//                 <ScrollView>
//                     {this.state.image ? this.renderAsset(this.state.image) : null}
//                     {this.state.images
//                         ? this.state.images.map((i) => (
//                             <View key={i.uri}>{this.renderAsset(i)}</View>
//                         ))
//                         : null}
//                 </ScrollView>

//                 <TouchableOpacity
//                     onPress={() => this.pickSingleWithCamera(false)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Single Image With Camera</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={() =>
//                         this.pickSingleWithCamera(false, (mediaType = 'video'))
//                     }
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Single Video With Camera</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={() => this.pickSingleWithCamera(true)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>
//                         Select Single With Camera With Cropping
//           </Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={() => this.pickSingle(false)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Single</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity onPress={() => this.cropLast()} style={styles.button}>
//                     <Text style={styles.text}>Crop Last Selected Image</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={() => this.pickSingleBase64(false)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Single Returning Base64</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={() => this.pickSingle(true)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Single With Cropping</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={() => this.pickSingle(true, true)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Single With Circular Cropping</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={this.pickMultiple.bind(this)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Select Multiple</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={this.cleanupImages.bind(this)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Cleanup All Images</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     onPress={this.cleanupSingleImage.bind(this)}
//                     style={styles.button}
//                 >
//                     <Text style={styles.text}>Cleanup Single Image</Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }
// }
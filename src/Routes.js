import * as React from 'react';
import { Button, Text, TextInput, View, TouchableOpacity, SafeAreaView, Pressable, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { useLoginReducer } from './reducers/useLoginReducer';
import SignIn from './containers/SignIn';
import Splash from './components/Splash';
import Home from './containers/Home';
import Details from './containers/Details';
import AppTour from './containers/AppTour';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import Ionicons from 'react-native-vector-icons/AntDesign';
import Explore from './containers/Explore';
import Settings from './containers/Settings';
import AsyncStorage from '@react-native-community/async-storage';
import NewArt from './containers/NewArt';
import Stars from 'react-native-vector-icons/MaterialIcons';
import CustomText from './components/CustomText';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Animated from 'react-native-reanimated';
import ArtScreen from './containers/ArtScreen';
import axios from 'axios'

function MyTabBar({ state, descriptors, navigation, position }) {
    return (
        <View style={{ flexDirection: 'row', }}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };
                // modify inputRange for custom behavior
                const inputRange = state.routes.map((_, i) => i);
                const opacity = Animated.interpolate(position, {
                    inputRange,
                    outputRange: inputRange.map(i => (i === index ? 1 : 0.6)),
                });

                return (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityStates={isFocused ? ['selected'] : []}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarTestID}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={{ flex: 1, marginHorizontal: '2%', justifyContent: 'center' }}
                        key={label}
                    >
                        {/* <Text style={{ textAlign: 'center' }}>{label}</Text> */}
                        <Animated.Text style={{ opacity, textAlign: 'center', borderWidth: 2, borderColor: isFocused ? 'black' : 'grey', borderRadius: 10, marginVertical: '2%', fontWeight: isFocused ? '500' : '400', fontSize: 18 }}>{label}</Animated.Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

function VideoScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Video!</Text>
        </View>
    );
}

function PhotoScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Photo!</Text>
        </View>
    );
}

function SoundScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Sound!</Text>
        </View>
    );
}

const TopTab = createMaterialTopTabNavigator();

export const ExploreTabs = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            {/* <ScrollView horizontal> */}
            <TopTab.Navigator tabBar={props =>
                <MyTabBar {...props}
                    tabBarOptions={{
                        activeTintColor: '#e91e63',
                        labelStyle: { fontSize: 12 },
                        style: { backgroundColor: 'powderblue' },
                    }} />}>
                <TopTab.Screen name="Art" component={ArtScreen} />
                <TopTab.Screen name="Video" component={VideoScreen} />
                <TopTab.Screen name="Photo" component={PhotoScreen} />
                <TopTab.Screen name="Sound" component={SoundScreen} />
            </TopTab.Navigator>
            {/* </ScrollView> */}
        </SafeAreaView>
    );
}



export const AuthContext = React.createContext();

const Stack = createStackNavigator();

const Routes = () => {

    const [state, dispatch] = useLoginReducer()

    React.useEffect(() => {
        // Fetch the token from storage then navigate to our appropriate place
        const bootstrapAsync = async () => {
            let userToken;

            try {
                console.log('Im here!!!')
                userToken = await AsyncStorage.getItem('userToken');
                console.log('Im here!!!', userToken)
            } catch (e) {
                // Restoring token failed
            }

            // After restoring token, we may need to validate it in production apps

            // This will switch to the App screen or Auth screen and this loading
            // screen will be unmounted and thrown away.
            dispatch({ type: 'RESTORE_TOKEN', token: userToken });
        };

        bootstrapAsync();
    }, []);

    const authContext = React.useMemo(
        () => ({
            signIn: async data => {
                // In a production app, we need to send some data (usually username, password) to server and get a token
                // We will also need to handle errors if sign in failed
                // After getting token, we need to persist the token using `AsyncStorage`
                // In the example, we'll use a dummy token
                // axios.post('https://serene-waters-13545.herokuapp.com/users/add', data)
                //     .then(function (response) {
                //         AsyncStorage.setItem('userToken', 'dummy-auth-token')

                //         dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token' });
                //     })
                //     .catch(function (error) {
                //         // handle error
                //         console.log(error);
                //     })
                try {
                    await AsyncStorage.setItem('userToken', 'dummy-auth-token')
                    console.log(data)
                    dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token' });
                } catch (e) {
                    // saving error
                }

            },
            signOut: async () => {
                try {
                    await AsyncStorage.removeItem('userToken')
                } catch (e) {
                    // remove error
                }
                dispatch({ type: 'SIGN_OUT' })
            },
            signUp: async data => {
                // In a production app, we need to send user data to server and get a token
                // We will also need to handle errors if sign up failed
                // After getting token, we need to persist the token using `AsyncStorage`
                // In the example, we'll use a dummy token
                // axios.post('https://serene-waters-13545.herokuapp.com/users/add', data)
                //     .then(function (response) {
                //         dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token' });
                //     })
                //     .catch(function (error) {
                //         // handle error
                //         console.log(error);
                //     })
                dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token' });
            },
        }),
        []
    );

    const Tab = createMaterialBottomTabNavigator();

    const AppTabs = () => {
        return (
            <Tab.Navigator
                shifting={true}

                initialRouteName='Home'
                screenOptions={({ route }) => ({
                    tabBarColor: '#f4511e',

                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === 'Home') {
                            iconName = 'home';
                        } else if (route.name === 'Settings') {
                            iconName = 'setting';
                        } else if (route.name === 'Explore') {
                            iconName = 'search1';
                        }
                        return <Ionicons name={iconName} size={24} color={color} />;
                    },
                })}>
                {/* <Tab.Screen name="Explore" component={ExploreTabs} /> */}
                <Tab.Screen name="Explore" component={Explore} />
                <Tab.Screen name="Home" component={Home} options={{ tabBarColor: 'black' }} />
                <Tab.Screen name="Settings" component={Settings} options={{ tabBarColor: 'purple' }} />
            </Tab.Navigator>
        );
    }

    return (
        <AuthContext.Provider value={authContext}>
            <NavigationContainer>
                {state.isLoading ? (
                    // We haven't finished checking for the token yet
                    <Stack.Navigator>
                        <Stack.Screen
                            name="Splash"
                            component={Splash}
                            options={{
                                headerShown: false,
                            }} />
                    </Stack.Navigator>
                ) : state.userToken == null ? (
                    // No token found, user isn't signed in
                    <Stack.Navigator
                        initialRouteName="AppTour"
                        mode='modal'
                    >
                        <Stack.Screen
                            name="AppTour"
                            component={AppTour}
                            options={{
                                headerShown: false,
                            }} />
                        <Stack.Screen
                            name="SignIn"
                            component={SignIn}
                            options={{
                                title: 'Log in',
                                headerBackTitleVisible: false,
                                headerStyle: {
                                    backgroundColor: '#6707ee',
                                },
                                headerTintColor: '#FFF',
                                headerTitleStyle: {
                                    fontWeight: 'bold',
                                },
                                // When logging out, a pop animation feels intuitive
                                animationTypeForReplace: state.isSignout ? 'pop' : 'push',
                            }}
                        />
                    </Stack.Navigator>
                ) : (
                            // User is signed in
                            <Stack.Navigator
                                // screenOptions={{ headerShown: false }}
                                initialRouteName='Home'
                                mode='modal'

                            >
                                <Stack.Screen name="Home" component={AppTabs}
                                    options={{
                                        headerShown: false
                                    }} />
                                <Stack.Screen name="Details" component={Details}
                                    options={({ route }) => ({
                                        headerTitle: () => (
                                            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                                                <CustomText
                                                    text={route.params.data.username}
                                                    size={30}
                                                    color='white'
                                                />
                                                <Stars name='stars' size={18} style={{ alignSelf: 'center', marginLeft: '3%' }} color='#fff' />

                                            </View>
                                        ),
                                        headerTintColor: '#fff',
                                        headerStyle: {
                                            backgroundColor: 'black'
                                        },
                                        headerBackTitleVisible: false,

                                    })}
                                />
                                <Stack.Screen name="NewArt" component={NewArt}
                                    options={{
                                        headerTitle: false,
                                        headerBackTitleVisible: false,
                                        headerRight: (props) => (
                                            <Text style={{ marginHorizontal: 5 }}>Post</Text>
                                        ),
                                    }} />
                            </Stack.Navigator>
                        )}
            </NavigationContainer>
        </AuthContext.Provider>
    )
}
export default Routes
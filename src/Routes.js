import * as React from 'react';
import { Button, Text, TextInput, View } from 'react-native';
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
                try {
                    await AsyncStorage.setItem('userToken', 'dummy-auth-token')
                    dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token' });
                } catch (e) {
                    // saving error
                }

            },
            signOut: () => dispatch({ type: 'SIGN_OUT' }),
            signUp: async data => {
                // In a production app, we need to send user data to server and get a token
                // We will also need to handle errors if sign up failed
                // After getting token, we need to persist the token using `AsyncStorage`
                // In the example, we'll use a dummy token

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
                                    backgroundColor: '#f4511e',
                                },
                                headerTintColor: '#fff',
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
                                                    text={route.params.data.name}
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

                                // options={{
                                //     // headerShown: false,
                                //     headerTintColor: '#fff',
                                //     headerStyle: {
                                //         backgroundColor: 'black'
                                //     },
                                //     headerBackTitleVisible: false,
                                //     headerRight: (props) => (
                                //         // <HeaderBackButton
                                //         //   {...props}
                                //         //   onPress={() => {
                                //         //     // Do something
                                //         //   }}
                                //         // />
                                //         <Text>Post</Text>
                                //     ),
                                // }} 
                                />
                                <Stack.Screen name="NewArt" component={NewArt}
                                    options={{
                                        headerTitle: false,
                                        headerBackTitleVisible: false,
                                        headerRight: (props) => (
                                            // <HeaderBackButton
                                            //   {...props}
                                            //   onPress={() => {
                                            //     // Do something
                                            //   }}
                                            // />
                                            <Text>Post</Text>
                                        ),
                                    }} />
                            </Stack.Navigator>
                        )}
            </NavigationContainer>
        </AuthContext.Provider>
    )
}
export default Routes
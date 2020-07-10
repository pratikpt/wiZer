import * as React from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { useLoginReducer } from './reducers/useLoginReducer';
import SignIn from './containers/SignIn';
import Splash from './components/Splash';
import Home from './containers/Home';
import Test from './containers/Test';
import AppTour from './containers/AppTour';
import AppTabs from './AppTabs';

export const AuthContext = React.createContext();

const Stack = createStackNavigator();

const Routes = () => {

    const [state, dispatch] = useLoginReducer()

    React.useEffect(() => {
        // Fetch the token from storage then navigate to our appropriate place
        const bootstrapAsync = async () => {
            let userToken;

            try {
                userToken = await AsyncStorage.getItem('userToken');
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

                dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token' });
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

    return (
        <AuthContext.Provider value={authContext}>
            <NavigationContainer>
                {state.isLoading ? (
                    // We haven't finished checking for the token yet
                    <Stack.Navigator>
                        <Stack.Screen name="Splash" component={Splash} />
                    </Stack.Navigator>
                ) : state.userToken == null ? (
                    // No token found, user isn't signed in
                    <Stack.Navigator
                        initialRouteName="AppTour"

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
                                cardStyleInterpolator:
                                    CardStyleInterpolators.forFadeFromBottomAndroid,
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
                            // <Stack.Navigator>
                            //     <Stack.Screen name="Home" component={Home} />
                            //     <Stack.Screen name="Test" component={Test} />
                            // </Stack.Navigator>
                            <AppTabs />
                        )}
            </NavigationContainer>
        </AuthContext.Provider>
    )
}
export default Routes
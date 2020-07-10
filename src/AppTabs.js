// import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import * as React from 'react';
import Home from './containers/Home';
import { Button, Text, Image, View } from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Test from './containers/Test';
import Settings from './containers/Settings';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { settings } from './assets/images';
import SettingsButton from "./assets/settings";
import Bck from "./assets/settings";

const Tab = createMaterialBottomTabNavigator();

const AppTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused
                            ? settings
                            : settings;
                    } else if (route.name === 'Settings') {
                        iconName = focused ? settings : settings;
                        color = focused ? 'blue' : 'red'
                    }

                    // You can return any component that you like here!
                    return <SettingsButton width='16' height='16' color='white' />;

                },
            })}>
            <Tab.Screen name="Home" component={Test} />
            <Tab.Screen name="Settings" component={Settings} />
        </Tab.Navigator>
    );
}
export default AppTabs
// import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import * as React from 'react';
import Home from './containers/Home';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Test from './containers/Test';
import Settings from './containers/Settings';


const Tab = createBottomTabNavigator();

const AppTabs = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Home" component={Test} />
            <Tab.Screen name="Settings" component={Settings} />
        </Tab.Navigator>
    );
}
export default AppTabs
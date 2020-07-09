import * as React from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-community/async-storage';
import SignIn from './src/containers/SignIn';
import Splash from './src/components/Splash';
import { useLoginReducer } from './src/reducers/useLoginReducer';
import Routes from './src/Routes';

export default Routes
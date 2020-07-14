import React from 'react'
import { Button, Text, View } from 'react-native';
import UI from '../components/UI';
import SearchBar from '../components/SearchBar';
import DismissKeyboard from '../components/DissmissKeyboard';

export default function Explore() {
    return (
        <DismissKeyboard>
            <UI>
                <SearchBar />
            </UI>
        </DismissKeyboard>
    )
}

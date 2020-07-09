import React from 'react'
import { AuthContext } from '../Routes';
import { Button, Text, View } from 'react-native';

const Settings = ({ navigation }) => {
    const { signOut } = React.useContext(AuthContext);

    return (
        <View style={{ paddingTop: 50, alignContent: 'center', justifyContent: 'center', alignSelf: 'center', alignItems: 'center' }}>
            <Button title="Sign out" onPress={signOut} />
        </View>
    );
}
export default Settings
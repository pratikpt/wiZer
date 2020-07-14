import React from 'react'
import { AuthContext } from '../Routes';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import UI from '../components/UI';

const Settings = ({ navigation }) => {
    const { signOut } = React.useContext(AuthContext);

    return (
        <UI>
            <View
                style={{
                    justifyContent: 'flex-end', alignItems: 'flex-end', alignContent: 'flex-end', alignSelf: 'flex-end'
                }}>
                <Image />
                <TouchableOpacity onPress={signOut}>
                    <Text>Sign out</Text>
                </TouchableOpacity>
            </View>
        </UI>
    );
}
export default Settings
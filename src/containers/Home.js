import React from 'react'
import { AuthContext } from '../Routes';
import { Button, Text, View } from 'react-native';

const Home = ({ navigation }) => {
    const { signOut } = React.useContext(AuthContext);

    return (
        <View>
            <Text>Signed in!</Text>
            <Button title="Sign out" onPress={signOut} />
            <Button title="Test" onPress={() => navigation.navigate("Test")} />
        </View>
    );
}
export default Home
import React from 'react'
import { AuthContext } from '../Routes';
import { Button, Text, TextInput, View } from 'react-native';

const SignIn = () => {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');

    const { signIn } = React.useContext(AuthContext);

    return (
        <View>
            <TextInput
                placeholder="Username"
                value={username}
                placeholderTextColor='black'
                style={{ backgroundColor: 'yellow', color: 'black' }}
                onChangeText={setUsername}
            />
            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <Button title="Sign in" onPress={() => signIn({ username, password })} />
        </View>
    );
}
export default SignIn
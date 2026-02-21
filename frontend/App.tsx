import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/screens/Auth/LoginScreen';
import RoomsScreen from './src/screens/Rooms/RoomsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Rooms" 
          component={RoomsScreen}
          options={{ title: 'Odalar' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
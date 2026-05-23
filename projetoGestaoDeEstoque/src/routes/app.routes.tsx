/* Direcionamento do Site Via StackNavigation. */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../screens/Home';
import Menu from '../screens/Menu';
import Ferramentas from '../screens/Ferramentas';
import EPIs from '../screens/EPIs';

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }} /* Comando Desabilita o Header acima da tela. */
      >

        <Stack.Screen
          name="Home"
          component={Home}
        />

        <Stack.Screen
          name="Menu"
          component={Menu}
        />

        <Stack.Screen
          name="Ferramentas"
          component={Ferramentas}
        />

        <Stack.Screen
          name="EPIs"
          component={EPIs}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
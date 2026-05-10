/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { SafeAreaView,Text, View, StyleSheet, useColorScheme } from 'react-native';


function App(){
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView>
      <View>
        <Text>
          Hello worldd!
        </Text>
        <Text>
          Hello worldd!
        </Text>
        <Text>
          Hello worldd!
        </Text>
        <Text>
          Hello worldd!
        </Text>
      </View>
    </SafeAreaView>
  );
}




export default App;

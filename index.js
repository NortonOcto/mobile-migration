/**
 * @format
 */

import {AppRegistry, Text, TextInput} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import crashlytics from '@react-native-firebase/crashlytics';
import App from './App';
import {name as appName} from './app.json';

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = Text.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

if (__DEV__) {
  crashlytics()
    .setCrashlyticsCollectionEnabled(true)
    .then(() => console.log('Coleção do Crashlytics habilitada via JS.'))
    .catch(e => console.error('Erro ao habilitar Crashlytics via JS:', e));
}
AppRegistry.registerComponent(appName, () => App);
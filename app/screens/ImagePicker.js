/*This is an Example of Searchable Dropdown*/
import React, { Component } from 'react';
//import react in our project
import {Text, Button, StatusBar, TextInput, KeyboardAvoidingView, View, StyleSheet, ScrollView, TouchableOpacity, AsyncStorage } from 'react-native';
//import basic react native components
import SearchableDropdown from 'react-native-searchable-dropdown';
import Geocoder from 'react-native-geocoding';
import * as ImagePicker from 'expo-image-picker';


var data = [];
import {Permissions, Notifications} from 'expo';


export default class ImagepickerClass extends React.Component {
  state = {
    email: '',
  };
 


  registerForPushNotifications = async () =>{
    const { status: existingStatus } = await Permissions.getAsync(
      Permissions.NOTIFICATIONS
    );
    let finalStatus = existingStatus;
  
    // only ask if permissions have not already been determined, because
    // iOS won't necessarily prompt the user a second time.
    if (existingStatus !== 'granted') {
      // Android remote notification permissions are granted during the app
      // install, so this will only ask on iOS
      const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
      finalStatus = status;
    }
  
    // Stop here if the user did not grant permissions
    if (finalStatus !== 'granted') {
      return;
    }
  
    // Get the token that uniquely identifies this device
    let token = await Notifications.getExpoPushTokenAsync();
    console.log('token', token);
    AsyncStorage.setItem('ExpoToken', token);
    let getExpoToken = await AsyncStorage.getItem('ExpoToken');
    console.log('getExpoToken', getExpoToken);
    alert(getExpoToken);

  }
  async componentDidMount() {
    // Geocoder.init("AIzaSyDB89wvfQUZwyqPTkcsCNmYdCrHcLqEHEU");
    // console.log('Geocoder.init("AIzaSyDB89wvfQUZwyqPTkcsCNmYdCrHcLqEHEU")',  Geocoder.init("AIzaSyDB89wvfQUZwyqPTkcsCNmYdCrHcLqEHEU"));
    // Geocoder.from(30.8611243, 75.8589106)
		// .then(json => {
    //   console.log('json', json);
		// // var addressComponent = json.results[0].address_components[0];
    // //   console.log('addressComponent', addressComponent);
    
    //               var add= json.results[0].formatted_address ;
    //               console.log('add', add);
    //                 var  value=add.split(",");
    //                 console.log('value', value);
    //                 count=value.length;
    //                 console.log('count', count);
    //                 country=value[count-1];
    //                 console.log('country', country);
    //                 state=value[count-2];
    //                 city=value[count-3];
    //                 console.log('city', city);
		// })
    // .catch(error => console.warn(error));
    // //Getting Device Id
    // const deviceId = Expo.Constants.deviceId;
    // console.log('deviceId', deviceId);
    this.registerForPushNotifications();
   
  }


  
 

  render() {
    let { image } = this.state;
    console.log('image', image);
   
    return (
      <View style={styles.container}>
          <Text>Welcome to React Native!</Text>
        
        </View>
    );
  }
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: 20,
    borderTopLeftRadius: 100,
    backgroundColor: '#FFFFFF',
  },
  floatingActionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    borderRadius: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  header: {
    // paddingTop: 20 + Constants.statusBarHeight,
    padding: 20,
    backgroundColor: '#336699',
  },
  description: {
    fontSize: 14,
    color: 'white',
  },
  input: {
    margin: 20,
    marginBottom: 0,
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 4,
    borderColor: '#ccc',
    borderWidth: 1,
    fontSize: 16,
  },
  legal: {
    margin: 10,
    color: '#333',
    fontSize: 12,
    textAlign: 'center',
  },
  form: {
    flex: 1,
    justifyContent: 'space-between',
  },
   image: {
    marginTop: 50
  },
  heading: {
      marginTop: 40
  },
  text: {
      marginHorizontal: 8,
      marginVertical: 10
  },
  bottom: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 36
  }
});
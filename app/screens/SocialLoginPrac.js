import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import firebase from 'firebase';
import { AuthSession, Facebook } from 'expo';
import twitter from 'react-native-simple-twitter';



class SocialLoginprac extends React.Component{
  
    constructor(props) {
        super(props);
    
        this.state = {
          isLoadingComplete: false,
        };
      }
    
      loadResourcesAsync = async () => Promise.all([
        twitter.setConsumerKey(Constants.manifest.extra.twitter.consumerKey, Constants.manifest.extra.twitter.consumerKeySecret),
      ]);
    
    render(){
        if (!this.state.isLoadingComplete && !this.props.skipLoadingScreen) {
            return (
              <AppLoading
                startAsync={this.loadResourcesAsync}
                onError={error => console.warn(error)}
                onFinish={() => this.setState({ isLoadingComplete: true })}
              />
            );
        return(
            <View style={{marginTop:50}}>
             
                <Text>Data Coming</Text>
                <TouchableOpacity title="Twitter">
                    <Text>hcbjasnj</Text>
                </TouchableOpacity>
            
            </View>
        )
    }
}
export default SocialLoginprac;
import React from 'react';
import { View, Text, AsyncStorage, Alert } from 'react-native';
import axios from 'axios';
import Loader from '../components/Loader';


// const USER_TOKEN =  JSON.stringify(AsyncStorage.getItem('responseToken'));
// console.log('USER_TOKEN_LogOut', USER_TOKEN);
// console.log('LogOutOutsideclass', AsyncStorage.getItem('responseToken'));
// const AuthStr = 'Bearer '.concat(USER_TOKEN); 

class LogOut extends React.Component{
  state={
    loaderStatus:false
  }
  async componentDidMount(){
     
      
      const token =  await AsyncStorage.getItem('responseToken');
    
      console.log('token', token);
        var that = this;
         axios.post('https://praywhere.up2mark.com/api/logout', { headers: { Authorization: 'Bearer ' + token} })
         .then( (response)=>{
         
          console.log('LogOut response', response);
         
          if(response.status === 200){
            console.log('Successfully LogOut');
            // alert(response.data.success);
            Alert.alert('Successfully logout !');
            // Asyncstorage.clear();
            that.setState({
              loaderStatus:false
            })
             this.props.navigation.navigate('Login');
          }
          else{
              Alert.alert('LogOut Fail');
            //   that.setState({
            //     loaderStatus:false
            //   })
          }
    
        }).catch(function(error){
          console.log('error', error);
          if(error.response){
           
            // alert(error.response.data.message);
            if(error.response.data.message == 'Unauthorized')
            {
              alert("Invalid Email Or Password");
            }
            that.setState({
              loaderStatus:false
            })
    
            console.log('error.response.status', error.response.status);
           
    
          }
    
        })
    

    }
    render(){
      console.log('this.state.loaderStatus', this.state.loaderStatus);
        return(
            <View>
                  {this.state.loaderStatus ? <Loader/> : <Text>.</Text>}
                
            </View>
        )
    }
}

export default LogOut;
  
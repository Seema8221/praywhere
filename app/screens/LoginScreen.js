import React from 'react';
import { Alert, Button, TextInput, View, StyleSheet, Text, TouchableOpacity, ImageBackground, AsyncStorage, Platform } from 'react-native';
import { Ionicons, EvilIcons, Entypo} from '@expo/vector-icons';
import Dialog, { SlideAnimation, DialogContent } from 'react-native-popup-dialog';
// import {createLoginService, dataStatus, setLoginProps, LOGIN_LOADING} from '../redux/actions/login';
import {forgetPasswordService, dataStatusForget, setForgetProps} from '../redux/actions/forgetPassword';
import {connect} from 'react-redux';
import Loader from '../components/Loader';
import PropTypes from 'prop-types';
import {Facebook} from 'expo';
// import { Google } from 'expo';
// import { AppAuth } from 'expo-app-auth';
import * as Google from 'expo-google-app-auth';
import * as firebase from 'firebase';

import axios from 'axios';
 AsyncStorage.removeItem('responseToken');


//  const firebaseConfig = {
//   apiKey: "AIzaSyA2QgNiZNZM2i8accsZ2RlY6l-gvUXG_xQ",
//   authDomain: "praywhere-1e910.firebaseapp.com",
//   databaseURL: "https://praywhere-1e910.firebaseio.com",
//   projectId: "praywhere-1e910",
//   storageBucket: "",
//   messagingSenderId: "128051745883",
//   appId: "1:128051745883:web:c43aa4765879c0b70c5b7e",
//   measurementId: "G-X4ZB299Q4V"
// };
// firebase.initializeApp(firebaseConfig);
// messaging.getToken().then((currentToken) => {
//   if (currentToken) {
//     console.log('currentToken', currentToken);
//   } else {
//     // Show permission request.
//     console.log('No Instance ID token available. Request permission to generate one.');
  
//   }
// }).catch((err) => {
//   console.log('An error occurred while retrieving token. ', err);
 
// });


class LoginScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email:'',
      emailError:'',
      password: '',
      passwordError:'',
      loaderStatus:false,
      userInfo:null,
      user: null,
      isSignedIn:false,
    };
  }


  //Facebook
  async logInFB() {
    try {
      const {
        type,
        token,
        expires,
        permissions,
        declinedPermissions,
      } = await Facebook.logInWithReadPermissionsAsync('2359379337509489', {
        permissions: ['public_profile'],
      });
      if (type === 'success') {
        // Get the user's name using Facebook's Graph API
        const response = await fetch(`https://graph.facebook.com/me?fields=id,name,email,birthday&access_token=${token}`)
      
        .then((response) =>{
          console.log('response', response);
          this.props.navigation.navigate('Home');

        })
        // .then((userInfo)=>{
        //   console.log('Facebook', userInfo);
        //   this.props.navigation.navigate('Home');

        // })
        
        .catch(()=>{
          alert('Error getting data from facebook');

        })

        // const userInfo = await response.json();
        // console.log('responseFacebookData', response);
        // console.log('userInfoFacebook', userInfo);
        // this.setState({
        //   userInfo
        // });
        // Alert.alert('Logged in!', `Hi ${(await response.json()).email}!`);

      } else {
        // type === 'cancel'
      }
    } catch ({ message }) {
      console.log('message', message);
      alert(`Facebook Login Error: ${message}`);

    }
  }


  _renderUserInfo =()=>{
    return(
      <View>
        {/* <Image
          source={{uri:this.state.userInfo.picture.data.url}}
          style={{width:100, height:20, borderRadius:50}}
        /> */}
        <Text style={{fontSize:20}}>
          {this.state.userInfo.name}
        </Text>
        <Text>ID: {this.state.userInfo.id}</Text>
        <Text>Email: {this.state.userInfo.email}</Text>
      </View>
    )
  }

  //Gmail Login
  doGoogleLogin = async() => {
    try{
      console.log('function Starting logInAsync');
      // const clientId  = await '128051745883-m3m6e7g30rlmbhp4pjda1oj8slab733m.apps.googleusercontent.com';
      
      // const iosClientId = await '128051745883-imc1o7fdlp1lp1f22csnq5ojjrl1n0fh.apps.googleusercontent.com';
      const scopes= await ['profile', 'email'];
      // const behavior= await 'web';

        const result = await Google.logInAsync({ 
          androidClientId:
          "128051745883-m3m6e7g30rlmbhp4pjda1oj8slab733m.apps.googleusercontent.com",
          scopes: ["profile", "email"]
        });
      console.log('Completed logInAsync', result) 
        
      if (result.type === "success") {
        // console.log('test' , result.type);
        console.log('function success2');
        alert('accesstoken' + result.accessToken + 'Username:' + result.user.name + 'Email:' + result.user.email );
        
          // this.props.navigation.navigate('Dashboardscreen');
        
      }else{
        console.log("Cancelled!")
      }
    } catch (e) {
      console.log("Error: ", e)
    }   
  }


  
  // logOutAsync = async ({ accessToken, clientId }) => {
  //   const config = {
  //     issuer: 'https://accounts.google.com',
  //     clientId,
  //   };
    
  //   return await AppAuth.revokeAsync(config, {
  //     token: accessToken,
  //     isClientIdProvided: !!clientId,
  //   });
  // }
  //Gmail Logins
  googlePress=()=>{
    // if (this.state.user) {
    //   this.logOutAsync();
    // } else {
      // this.doGoogleLogin();
    // }
  }


  validate= async ()=>{
    // console.warn("I am Coming Here");
    const {email, password} = this.state;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ ;

    if(email == ""){

      this.setState({
        emailError: "Please Fill the Username"
      })

    }
    else if (emailRegex.test(email)== false){
      this.setState({emailError: "Please Enter Valid Email"})

    }
    else if(password == ""){

      this.setState({
        passwordError: "Please Fill the Password"
      })

    }
    else{
      console.log("Successfully Data FillUp");
    }
    const getDeviceId = await AsyncStorage.getItem('getdeviceId')
      console.log('getDeviceIddddddddddddddddddd', getDeviceId);
     const loginInputs={
      email:this.state.email,
      password:this.state.password,
      device_id: getDeviceId,
    }



    // firebase.auth().createUserWithEmailAndPassword(loginInputs.email, loginInputs.password)
    // .then(response=>{
    //   db.collection('users')
    // }).catch(function (err) {
    //   console.log('createUserWithEmailAndPassword', err);
    // });

    // Sign in existing user
    // firebase.auth().signInWithEmailAndPassword(loginInputs.email, loginInputs.password)
    // .catch(function(err) {
    //   console.log('signInWithEmailAndPassword', err);
    // });
   

    
    this.setState({
      loaderStatus:true
    })
    var that = this;
   
    // console.log('AsyncStorage.getToken', JSON.stringify(AsyncStorage.getItem('responseToken')));
    // await AsyncStorage.clear();
    await axios.post('https://praywhere.up2mark.com/api/login', loginInputs).then(async (response)=>{
     
      console.log('responseLogin', response);
     
    
      await AsyncStorage.setItem('responseToken', response.data.access_token);
      await AsyncStorage.setItem('userId', response.data.user_id.toString());
      // const getUserId = await  AsyncStorage.getItem('userId');
      // console.log('getUserId', getUserId);
      console.log('response.data.access_token', response.data.access_token);
      // console.log('AsyncStorageGetUserId', AsyncStorage.getItem('userId'));
      console.log('AsyncStorageGetToken', AsyncStorage.getItem('responseToken'));
     
      if(response.status === 200){
        console.log('Successfully Login');
        // alert("Successfully Login");
        that.setState({
          loaderStatus:false
        })
        this.props.navigation.navigate('Home');
      }
      else{
          console.log('Login Fail');
          alert('Login Fail');
          that.setState({
            loaderStatus:false
          })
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





    console.log('this.state.email', this.state.email);
    console.log('this.state.email', this.state.password);
    // this.props.dataStatus();
    // this.props.setLoginProps();
    // console.log('!this.state.loaderStatus', this.state.loaderStatus);
    // createLoginService(loginInputs);
    
    // this.setState({
    //   loaderStatus:true
    // })
   

  }

  forgetValigate=()=>{
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ ;
    const {email} = this.state;
    if(email == ""){
      this.setState({
        emailError: "Please Fill the Email"
      })
    }
    else if (emailRegex.test(email)== false){
      this.setState({emailError: "Please Enter Valid Email"})

    }
    else{
      Alert.alert('Please Check Your Email');
    }
    const forgetInputs={
      email:this.state.email
    }


    this.props.dataStatusForget();
    this.props.setForgetProps();
    forgetPasswordService(forgetInputs);

    
  }

  render() {

     let { payload, isloadingComplete } = this.props;
     const { navigate } = this.props.navigation;
    // console.log('isloadingCompleteeeeeeeeeeee', this.props.isLoadingComplete);
    // console.log('payloaddddddddddd', payload);
     console.log('this.state.loaderStatusRender', this.state.loaderStatus);
    return (
       

          <ImageBackground source={require('../../assets/Images/add-design.png')} style={{ width: '100%', height: '100%', opacity: 0.9 }}>
            <View style={styles.content}>
                {this.state.loaderStatus ? <Loader/> :
                  <View style={styles.container}>
                    <Text style={styles.headingText}>Login</Text>

                    <TextInput
                      value={this.state.email}
                      onChangeText={email => this.setState({ email })}
                      placeholder={'email'}
                      style={styles.input}
                    />
                    <Text style={{color: 'red', textAlign: 'left'}}>{this.state.emailError}</Text>


                    <TextInput
                      value={this.state.password}
                      onChangeText={password => this.setState({ password })}
                      placeholder={'Password'}
                      secureTextEntry={true}
                      style={styles.input}
                    />
                    <Text style={{color: 'red', textAlign: 'left'}}>{this.state.passwordError}</Text>


                    <View style={styles.divWrapperSpaceTop}>
                      <View style={styles.divContent}>
                        {/* <Text style={styles.keywordColor}>Forget password</Text> */}
                                    <View>
                                        <Text
                                          onPress={() => {
                                            this.setState({ visible: true });
                                          }}
                                          style={styles.forgetCss}
                                          >Forget password</Text>
                                        <Dialog
                                          visible={this.state.visible}
                                          dialogAnimation={
                                            new SlideAnimation({
                                            slideFrom: 'bottom',
                                          })
                                        
                                        }
                                          onTouchOutside={() => {
                                            this.setState({ visible: false });
                                          }}
                                          style={{width:200, height:200, paddingBottom:20, paddingLeft:20, paddingRight:20}}
                                        >
                                          <DialogContent >
                                              <TextInput
                                                placeholder={'Email'}
                                                value={this.state.email}
                                                onChangeText={email => this.setState({ email })}
                                                style={{width: 200, height: 44, padding: 10, borderBottomColor: '#CBCBCB', borderBottomWidth: 1}}
                                              />
                                              <Text style={{color: 'red', textAlign: 'left'}}>{this.state.emailError}</Text>
                                          
                                          </DialogContent>
                                          <TouchableOpacity onPress={this.forgetValigate} style={{marginBottom:20, paddingLeft:20, paddingRight:20}}>
                                            <Text style={[styles.mailBtn, {width:'100%', marginTop:0}]}>
                                              Send Email
                                            </Text>
                                          </TouchableOpacity>
                                        </Dialog>
                                      </View>
                                      <TouchableOpacity style={styles.btnSpaceTopLogin} onPress={this.validate}>
                                        <Text style={styles.loginBtn}>
                                          Login
                                        </Text>
                                      </TouchableOpacity>
                      </View>
                      
                      <View>
                        <Text style={styles.keywordColorWhite}>
                          First time here?
                        </Text>
                      </View>
                      <View style={styles.divContentLeft}>
                        <TouchableOpacity onPress={() => navigate('Register')}>
                          <Text style={styles.keywordColor}>Register Here</Text>
                        </TouchableOpacity>
                      </View>

                    </View>

                    <View style={[styles.divWrapper]}>
                      <View style={styles.divContentSocial}>
                        <TouchableOpacity style={[styles.btnSpaceTop, {width:'100%'}]} onPress={this.logInFB.bind(this)}>
                          <Text style={styles.facebookBtn}>
                            <EvilIcons name="sc-facebook" style={styles.iconCss} />
                            Facebook
                          </Text>
                        </TouchableOpacity>

                      </View>
                      <View style={styles.divContentSocial}>
                        <TouchableOpacity style={[styles.btnSpaceTop,{width:'100%', alignSelf:'center'}]} onPress={this.doGoogleLogin}>
                          <Text style={styles.googleBtn}>
                            <Entypo name="google-" style={styles.iconCssGoogle} /> Google
                          </Text>
                        </TouchableOpacity>

                      </View>
                      {/* <View style={styles.divContent}>
                        <TouchableOpacity style={styles.btnSpaceTop}>
                          <Text style={[styles.twitterBtn, {alignSelf:'center'}]}>
                            <EvilIcons name="sc-twitter" style={styles.iconCss} /> Twitter
                          </Text>
                        </TouchableOpacity>

                      </View> */}

                    

                    </View>
                       {/* Facebook Button Login
                       <View>
                          {!this.state.userInfo ? (<Button title="Connect with Facebook" onPress={this.logInFB.bind(this)}></Button>) :(this._renderUserInfo())}
                      </View>  */}
                  

                      <View style={styles.borderInline}>
                        <View style={styles.hrLine} />
                        <Text style={styles.keywordOr}>Or</Text>
                        <View style={styles.hrLine} />
                      </View>

                      <View style={styles.divContent}>

                        <TouchableOpacity style={styles.btnSpaceTop} onPress={() => navigate('Home')}>
                        {/* <TouchableOpacity style={styles.btnSpaceTop}> */}
                          <Text style={styles.guestUserBtn}>
                            Guest User
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                    
                  }
                </View>
          </ImageBackground>
       
    );
  }
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    paddingTop:Platform.OS === 'ios' ? 100 : 0

  },
  input: {
    width: 310,
    height: 44,
    paddingTop: Platform.OS === 'ios' ? 25 : 10,
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
    padding: 10,
    marginBottom: 10,
    borderBottomColor: '#fff',
    borderBottomWidth: 2,
    color:'#fff'

  },
  headingText: {
    fontSize: 25,
    color: '#fff',
    paddingTop: 80,
    marginBottom: 20
  },
  divWrapper: {
    flex: 1,
    flexDirection: 'row'
  },
  divWrapperSpaceTop: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 10
  },
  divContent: {
    flex: 1,
    fontSize: 12,
  },
  divContentSocial: {
    flex: 1,
    fontSize: 12,
  },
  divContentLeft: {
    marginLeft:5
  },

  keywordColorWhite: {
    color: '#fff',
    fontSize: 11
  },
  keywordWhiteBold: {
    color: '#fff',
    fontWeight: 'bold',

  },
  forgetCss: {
    color:'#F36B29', 
    fontSize:11,
    marginLeft:Platform.OS === 'ios' ? 30 : 0

  },
  loginBtn: {
    color: '#fff',
    borderRadius: 20,
    backgroundColor: '#F26422',
    paddingTop: Platform.OS === 'ios' ? 10 : 6,
    paddingBottom: Platform.OS === 'ios' ? 10 : 6,
    paddingLeft: 18,
    paddingRight: 18,
    width: 85,
    marginLeft:Platform.OS === 'ios' ? 30 : 0,
    marginTop:Platform.OS === 'ios' ? 10 : 0,
    textAlign: 'center',
  },
  mailBtn: {
  	width:Platform.OS === 'ios' ? 180 : 100,
  	color: '#fff',
    borderRadius: 20,
    backgroundColor: '#F26422',
    paddingTop: Platform.OS === 'ios' ? 10 : 6,
    paddingBottom: Platform.OS === 'ios' ? 10 : 6,
    paddingLeft: 18,
    paddingRight: 18,
    marginLeft:Platform.OS === 'ios' ? 25 : 0,
    marginRight:Platform.OS === 'ios' ? 30 : 0,
    marginTop:Platform.OS === 'ios' ? 10 : 0,
    textAlign: 'center'
  },
  btnSpaceTopLogin: {
    marginTop: 20
  },
  btnSpaceTop: {
    marginTop: 0,
    marginBottom: 0
  },
  facebookBtn: {
    backgroundColor: '#517CC0',
    color: '#fff',
    textAlign:'center',
    paddingTop: Platform.OS === 'ios' ? 7: 5,
    paddingLeft: Platform.OS === 'ios' ? 30: 15,
    paddingRight: Platform.OS === 'ios' ? 30: 15,
    paddingBottom: Platform.OS === 'ios' ? 7 : 5,
    fontSize: 12,
    marginLeft:Platform.OS === 'ios' ? 14: 0,
    marginRight:10,

  },
  googleBtn: {
    backgroundColor: '#E04A32',
    color: '#fff',
    textAlign:'center',
    paddingTop: Platform.OS === 'ios' ? 8: 5,
    paddingLeft: Platform.OS === 'ios' ? 35: 15,
    paddingRight: Platform.OS === 'ios' ? 35: 15,
    paddingBottom: Platform.OS === 'ios' ? 8 : 5,
    fontSize: 12,
    marginLeft: 10,
    marginRight: 5,

  },
  twitterBtn: {
    backgroundColor: '#65CDF4',
    color: '#fff',
    paddingTop: 5,
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 5,
    fontSize: 12,

  },
  iconCss: {
    color: '#fff',
    fontSize: 18,

  },
  iconCssGoogle: {
    color: '#fff',
    fontSize: 15,

  },
  borderInline: {
    flexDirection: 'row',

  },
  hrLine: {
    width: 100,
    height: 0.5,
    backgroundColor: '#fff',
    position: 'relative',
    top: -30,

  },
  keywordOr: {
    fontSize: 20,
    color: '#fff',
    position: 'relative',
    top: -45,
    paddingLeft: 5,
    paddingRight: 5

  },
  guestUserBtn: {
    color: '#fff',
    borderRadius: 20,
    backgroundColor: '#F26422',
    paddingTop: Platform.OS === 'ios' ? 12: 10,
    paddingBottom: Platform.OS === 'ios' ? 12: 10,
    paddingLeft: 20,
    paddingRight: 20,
    width: 150,
    textAlign: 'center',

  },
  content: {
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    color: 'white'
  },
  keywordColor: {
    color: '#F36B29',
    fontSize: 11,
    marginRight:Platform.OS === 'ios' ? 30 : 0

  }
});

function mapStateToProps(state){
  console.log('state.forgetReducer', state.forgetReducer);
  const{payload, isLoadingComplete} = state.forgetReducer;
  console.log('isLoadingComplete', isLoadingComplete);
  return{
    payload:payload,
    isLoadingComplete:isLoadingComplete
  }

}
export default connect(mapStateToProps, {forgetPasswordService, dataStatusForget, setForgetProps})(LoginScreen);


// export default LoginScreen;
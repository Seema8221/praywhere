import React from 'react';
import { TextInput, View, StyleSheet, Text, ImageBackground, TouchableOpacity, ScrollView, Platform} from 'react-native';
import { Ionicons, EvilIcons, Entypo} from '@expo/vector-icons';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {createRegisterService, dataStatus, setRegisterProp} from '../redux/actions/register';
import Loader from '../components/Loader';
import axios from 'axios';
import {Facebook} from 'expo';

class RegisterScreen extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            username: '',
            password: '',
            password_confirmation:'',
            name: '',
            email: '',
            NameError: '',
            EmailError:'',
            usernameError: '',
            PasswordError:'',
            ConfirmPwdError: '',
            success:'',
            loaderStatus:false,
        };
    }
  
    //Facebook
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

    //Validation
    validate =()=>{
      
        const {name, email, username, password, password_confirmation} = this.state;
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ ;
        // const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
        if(name == ""){
    
            this.setState({NameError: "Please Fill the First name"})
        }
        else if(email == ""){
        
            this.setState({EmailError: "Please Fill the Email"})
        }
        else if (emailRegex.test(email)== false){
            this.setState({EmailError: "Please Enter Valid Email"})

        }
   
        else if(password == ""){
            this.setState({PasswordError: "Please Fill Password"})

        }
        // else if(password.length < 6){
        //     this.setState({PasswordError: "enter at least 6 digit!"})

        // }
        else if (password_confirmation == ""){
            this.setState({ConfirmPwdError: "Please Fill Password"})

        }
        else if (password !== password_confirmation) { 
            this.setState({ConfirmPwdError: "Password and Confirm Password not matched"}) 
            
        } 
        else{
            //  alert("Please Your Form Is Submitted Successfully");
            console.log("End To Validation");
 
        }
    //Data Insert
        var registerInput = {
            name:this.state.name,
            email: this.state.email,
            password:this.state.password,
            password_confirmation:this.state.password_confirmation,
        }
        console.log('registerInput', registerInput);
        console.log('this.state.name', this.state.name,);
        console.log('this.state.email', this.state.email);
        // console.log('this.state.username', this.state.username);
        console.log('this.state.password', this.state.password);
        console.log('this.state.ConfirmPwd', this.state.password_confirmation);



        axios.post('https://praywhere.up2mark.com/api/signup', registerInput).then((response)=>{
            console.log('response', response);
            if(response.status === 201)
            {
                alert("Successfully Registerd");
                this.props.navigation.navigate('Login');
            }
            else{
                console.warn('Some Error Occured');
                result.status = false;
                alert('Register Failed');
            }
      
          }).catch(function(error){
            console.log('error', error);
            if(error.response){
                console.log('error.response.data', error.response.data);
                alert(error.response.data.message);
                console.log('error.response.status', error.response.status);
    
            }});
        // createRegisterService(registerInput);
        // this.setState({
        //     loaderStatus:true
        // })
    }
   
    render() {
        

        const {navigate} = this.props.navigation;
        return (
            <ScrollView contentContainerStyle={styles.contentContainer}>
        
                <ImageBackground source={require('../../assets/Images/add-design.png')} style={{ width: '100%', opacity: 0.9 }}>
                
                        <View style={styles.content}>
                           
                                <View style={styles.container}>
                                    {this.state.loaderStatus ? <Loader/> : <View></View>}
                                            <Text style={styles.headingText}>Sign Up</Text>
 
                                            <View>
                                              
                                                <TextInput
                                                    // value={this.state.name}
                                                
                                                    placeholder={'Name'}
                                                    style={styles.input}
                                                    onChangeText ={name => this.setState({
                                                        name
                                                    })}

                                                />
                                                  <Text style={{color: 'red', textAlign: 'left'}}>{this.state.NameError}</Text>
                                            </View>
                                            <View>
                                                <TextInput
                                                    // value={this.state.email}
                                                    placeholder={'Email'}
                                                    style={styles.input}
                                                    onChangeText ={email => this.setState({
                                                        email
                                                    })}
                                                />
                                                 <Text style={{color: 'red', textAlign: 'left'}}>{this.state.EmailError}</Text>
                                            </View>
                                            
                                            <View>
                                                <TextInput
                                                    value={this.state.username}
                                                    onChangeText={username=> this.setState({ username })}
                                                    placeholder={'Username'}
                                                    style={styles.input}
                                                />
                                                 <Text style={{color: 'red', textAlign: 'left'}}>{this.state.usernameError}</Text>
                                            </View>

                                            <View>
                                                <TextInput
                                                    // value={this.state.password}
                                                    onChangeText={password => this.setState({ password })}
                                                    placeholder={'Password'}
                                                    secureTextEntry={true}
                                                    style={styles.input}
                                                />
                                                 <Text style={{color: 'red', textAlign: 'left'}}>{this.state.PasswordError}</Text>
                                            </View>
                                            <View>
                                                <TextInput
                                                    
                                                    onChangeText={password_confirmation => this.setState({ password_confirmation })}
                                                    placeholder={'Confirm Password'}
                                                    secureTextEntry={true}
                                                    style={styles.input}
                                                />
                                                 <Text style={{color: 'red', textAlign: 'left'}}>{this.state.ConfirmPwdError}</Text>
                                            </View>
                                            <View style={styles.divWrapperSpaceTop}>
                                                <View style={styles.divContent}>

                                                    <TouchableOpacity style={{alignSelf:'flex-start'}}
                                                        onPress={this.validate}
                                                    >
                                                        <Text style={styles.loginBtn}>
                                                            Sign Up
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View> 
                                                
                                                    <View style={styles.divContent}>
                                                    
                                                            <Text style={styles.keywordColorWhite}>Already have an account</Text>
                                                    
                                                            <TouchableOpacity onPress={() => navigate('Login')}>
                                                                <Text style={styles.keywordColor}>Login</Text>
                                                            </TouchableOpacity>
                                                    </View>
                                                

                                            </View>

                                            <View style={styles.divWrapper}>
                                                <View style={styles.divContentSocial}>
                                                    <TouchableOpacity  style={[styles.btnSpaceTop, {width:'100%'}]} onPress={this.logInFB.bind(this)}>
                                                    <Text style={styles.facebookBtn}>
                                                        <EvilIcons name="sc-facebook" style={styles.iconCss} />
                                                        Facebook
                                                    </Text>
                                                    </TouchableOpacity>

                                                </View>
                                                <View style={styles.divContentSocial}>
                                                    <TouchableOpacity style={[styles.btnSpaceTop,{width:'100%', alignSelf:'center'}]}>
                                                    <Text style={styles.googleBtn}>
                                                        <Entypo name="google-" style={styles.iconCss} /> Google
                                                                    </Text>
                                                    </TouchableOpacity>

                                                </View>
                                                {/* <View style={styles.divContent}>
                                                    <TouchableOpacity style={styles.btnSpaceTop}>
                                                        <Text style={styles.twitterBtn}>
                                                            <EvilIcons name="sc-twitter" style={styles.iconCss} /> Twitter
                                                        </Text>
                                                    </TouchableOpacity>

                                                </View> */}

                                            </View>
                                    
                                
                                </View>
                           
                        </View>

                
                </ImageBackground>
            </ScrollView>
        )
    }

}

const styles = StyleSheet.create({
    contentContainer: {
        paddingVertical: 0
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 25,
        marginTop:Platform.OS === 'ios' ? 100 : 50

    },
    input: {
        width: 310,
        height: 35,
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
        paddingTop: 40,
        marginBottom:Platform.OS === 'ios' ? 40 : 0

    },
    divWrapper: {
        flex: 1,
        flexDirection: 'row'
    },
    divContent: {
        flex: 1,
        fontSize: 12,
        alignItems: 'flex-end'
    },
    content: {
        height: Platform.OS === 'ios' ? 900 : 700,
        width: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        color: 'white',
    },
    keywordColorWhite: {
        color: '#fff',
        fontSize: 11,
        marginRight:Platform.OS === 'ios' ? 25 : 0,
        marginTop:Platform.OS === 'ios' ? 15 : 0,
    },
    keywordColor: {
        color: '#F36B29',
        fontSize: 12,
        marginRight:Platform.OS === 'ios' ? 25 : 0,
        fontWeight: 'bold'
    },
    divWrapperSpaceTop: {
        flex: 1,
        flexDirection: 'row',
        marginTop: 10,
    },
    guestUserBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 5,
        paddingBottom: 10,
        paddingLeft: 20,
        paddingRight: 20,
        width: 150,
        textAlign: 'center',
    
    },
    SpaceTop:{
        marginTop:35
    },
    iconCss: {
        color: '#fff',
        fontSize: 17,
    
    },
    facebookBtn: {
        backgroundColor: '#517CC0',
        color: '#fff',
        paddingTop: Platform.OS === 'ios' ? 8 : 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: Platform.OS === 'ios' ? 8 : 5,
        fontSize: 12,
        textAlign:'center',
    
      },
      googleBtn: {
        backgroundColor: '#E04A32',
        color: '#fff',
        paddingTop: Platform.OS === 'ios' ? 7 : 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: Platform.OS === 'ios' ? 7 : 5,
        fontSize: 12,
        marginLeft: 5,
        marginRight: 5,
        textAlign:'center'
    
      },
      twitterBtn: {
        backgroundColor: '#65CDF4',
        color: '#fff',
        paddingTop: 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 5,
        fontSize: 12,
    
      },
      btnSpaceTop:{
          marginTop:0
      },
      loginBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingLeft: 18,
        paddingRight: 18,
        textAlign: 'center',
        marginTop:Platform.OS === 'ios' ? 15 : 0,
        width: Platform.OS === 'ios' ? 120 : 85,
        paddingTop: Platform.OS === 'ios' ? 10 :6,
        paddingBottom: Platform.OS === 'ios' ? 10 :6,
        marginLeft:Platform.OS === 'ios' ? 25 : 0,
      },
      divContentSocial: {
        flex: 1,
        fontSize: 12,
      },

});


// function mapStateToProps(state){
//     console.log('state.productsReducer', state.registerReducer);
//     const { payload, isloadingComplete } = state.registerReducer;
//     console.log('payload', payload);
//     return {
//         payload: payload,
//         isloadingComplete: isloadingComplete
//     }
// }

// export default connect(mapStateToProps, {createRegisterService, dataStatus, setRegisterProp})(RegisterScreen);
export default RegisterScreen;
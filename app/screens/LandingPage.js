import React from 'react';
import { StyleSheet, Text, View, Image, CheckBox, Button, TouchableOpacity, AsyncStorage} from 'react-native';
import { Col, Row, Grid } from 'react-native-easy-grid';
import Geolocation from 'react-native-geolocation-service';
import Loader from '../components/Loader';

 class HomeScreen extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            checked:false,
            isDisabled:true,
            backColor:'#EFF0F1',
            txtColor:'#EFF0F1',
            loaderStatus:false,
        }
    }
     
    agreeTermsCondition=()=>{
        console.log('State Checked');
        this.setState({
            isDisabled:!this.state.isDisabled,
            checked:!this.state.checked,
            backColor:'#F36523',
            txtColor:'#F36523',
            
        })
        console.log('this.state.isDisableddddddddddd', !this.state.isDisabled);
        console.log('this.state.checkeddddddd', !this.state.checked);
    }
    getLocation = async ()=>{
       
        const { navigate } = this.props.navigation;

        console.log("Getting Location");
          // Instead of navigator.geolocation, just use Geolocation.
            
            await navigator.geolocation.getCurrentPosition(
                (position) => {
                  
                    console.log('position', position);
                        this.setState({
                            loaderStatus:true
                        })
                   
                       try {
                          AsyncStorage.setItem('longitude', JSON.stringify(position.coords.longitude));
                          AsyncStorage.setItem('latitude', JSON.stringify(position.coords.latitude));
                          console.log('WithInTryBlock');
                            this.setState({
                                loaderStatus:false
                            })
                          navigate('Login');
                        } catch (error) {
                        // Error saving data
                        alert('errorrrrrrrrrrr', error);
                        this.setState({
                            loaderStatus:false
                        })
                      }

                      //Getting Longitude From Local Storage
                     AsyncStorage.getItem('longitude')
                     .then((value) => {
                        const data = JSON.parse(value);
                        console.log('Getting Longitude From Local Storage', data);
                      });

                    
                      //Getting Latitude From Local Storage
                      AsyncStorage.getItem('latitude')
                      .then((value) => {
                         const data = JSON.parse(value);
                         console.log('Getting latitude From Local Storage', data);
                       });
                       
            
                },
                (error) => {
                    // See error code charts below.
                    console.log('error', error.code, error.message);
                },
                { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
            );
        

    }

   async componentDidMount(){
        //Getting Device Id
        const deviceId = await Expo.Constants.deviceId;
        console.log('deviceId', deviceId);
        AsyncStorage.setItem('getdeviceId', deviceId);
        const getDeviceId = await AsyncStorage.getItem('getdeviceId');
        console.log('getDeviceId', getDeviceId);

        const { navigate } = this.props.navigation;
        var long = await AsyncStorage.getItem('longitude');
        var latt = await AsyncStorage.getItem('latitude');
        console.log('AsyncStorage.getItem',  long);
        console.log('AsyncStorage.getItem', latt);
        // .then((value) => {
        //    const data = JSON.parse(value);
        //    console.log('Getting Longitude From Local Storage', data);
           if(long === null && latt === null){
                 navigate('Landing');
            }
            else{
                navigate('Login');
            }
        //  });
    }



    render(){
    
        const {navigate} = this.props.navigation
        console.log('this.state.isDisabled', this.state.isDisabled);
        console.log('this.state.checked', this.state.checked)
        return(
            <View style={styles.container}>
                 {this.state.loaderStatus ? <Loader/>: <View></View>}
                <Grid style={styles.gridPadding}>
                   
                    <Row size={10}> 
                        
                            <Text style={styles.box1}>
                                <Text style={styles.keywordColor}>Praywhere </Text> 
                                needs your location to calculate accurate prayer times.
                            </Text>
                    </Row>
                    <Row size={20}></Row>
                    <Row size={15}>
                        <Image style={styles.logoCss} source={require('../../assets/Images/pray-where-logo.png')} />
                    </Row>
                    <Row size={30}></Row>
                    <Row size={10}> 
                        <CheckBox checked={this.state.checked}
                          onChange={this.agreeTermsCondition}
                        />
                        <Text>
                            I agree to the Praywhere T&C's and Privacy Policy, and to collection of sensitive personal data about me.
                        </Text>
                    </Row>
                    <Row size={10} style={styles.box1}>
                        {/* <TouchableOpacity onPress={() => navigate('Login')}> */}
                        <TouchableOpacity onPress={this.getLocation} disabled={this.state.isDisabled}>
                            <Text style={[styles.btn, {borderColor:this.state.backColor}, {color:this.state.txtColor}]}>
                                Get Location
                            </Text>
                        </TouchableOpacity>
                    </Row>
                </Grid>
             
            </View>
        );
    }
}
export default HomeScreen;


const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
      padding:20,
    },
    gridPadding:{
        paddingTop: 20,
        paddingLeft:20,
        paddingRight: 20,
        paddingBottom: 20,
        alignItems: 'center',
    },
    keywordColor:{
        color: '#F36B29'
    },
    box1:{
        
        alignItems: 'center',
    },
    btn:{
        //  color: '#F36B29',
        borderWidth: 1,
        borderRadius:20,
        // borderColor:'#F36B29',
        paddingTop:10,
        paddingBottom:10,
        paddingLeft:30,
        paddingRight:30
    },
    logoCss:{
        height:150,
         width:'50%',
         resizeMode: 'contain'
    }
  });
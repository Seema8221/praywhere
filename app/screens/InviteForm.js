import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, TextInput, Button, ScrollView, KeyboardAvoidingView, AsyncStorage } from 'react-native';
// import DateTimePicker from "react-native-modal-datetime-picker";
import DatePicker from 'react-native-datepicker';
import { GoogleAutoComplete, GoogleLocationDetailResult, GoogleLocationResult } from 'react-native-google-autocomplete';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import {inviteFormSubmit, setInviteProp, dataInviteStatus} from '../redux/actions/inviteForm';
import Textarea from 'react-native-textarea';
import {connect} from 'react-redux';
import {getAnswerDisplay, setAnswerProp, dataStatusAnsDislay} from '../redux/actions/answerScreen';

// const homePlace = { description: 'Home', geometry: { location: { lat: 48.8152937, lng: 2.4597668 } }};
// const workPlace = { description: 'Work', geometry: { location: { lat: 48.8496818, lng: 2.2940881 } }};

var totalDate;
var intialDate;
var date = new Date().getDate();
console.log('date', date);
var month = new Date().getMonth() + 1;
console.log('month', month);
var year = new Date().getFullYear();
console.log('year', year);
intialDate = date + '-' + month + '-' + year;
console.log('intialDate', intialDate);

class InviteForm extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            isDateTimePickerVisible: false,
            isTimePickerFrom:false,
            isTimePickerTo: false,
            date:intialDate,
            time:"",
            toTime:'',
            Description:'',
        };
       
    }
    showDateTimePicker = () => {
        this.setState({ isDateTimePickerVisible: true });
      };
      showTimePickerFrom=()=>{
          this.setState({
            isTimePickerFrom: true

          })
      }
      showTimePickerTo =()=>{
        this.setState({
            isTimePickerTo: true

        })

      }
    
      hideDateTimePicker = () => {
        this.setState({ isDateTimePickerVisible: false,
            isTimePickerFrom:false,
            isTimePickerTo:false
        });
      };
    
      handleDatePicked = date => {
        console.log("A date has been picked: ", date);
        this.hideDateTimePicker();
      };
      componentDidMount(){
        var date = new Date().getDate();
        console.log('date', date);
        var month = new Date().getMonth() + 1;
        console.log('month', month);
        var year = new Date().getFullYear();
        console.log('year', year);
        totalDate = date + '-' + month + '-' + year;
        console.log('totalDate', totalDate);

      }
      
      //Submit Form
      submitInvite= async ()=>{
          const {Description, date, time, toTime} = this.state;
          console.log('submit Form');
          if(Description == ""){
              alert("Please Enter Address");
          }
          else if(date == "" ){
            alert("Please Select Date");
          }
          else if(time == "")
          {
              alert("Please Select Time")
          }
          else if(toTime == ""){
              alert("Please Select Time")

          }
          else{
              console.log("Form FillUp");
          }
           const {payloadAllAnswer, isloadingAllAnswers} = this.props;
           let quesDetail=[];
           if(isloadingAllAnswers){
            quesDetail = payloadAllAnswer.length<=0 ? [] : payloadAllAnswer.data.message;
                console.log('quesDetailInvite', quesDetail[0].id);
            }
            const getUserId = await  AsyncStorage.getItem('userId');
            console.log('getUserId', getUserId);

          const inviteInput={
              user_id : 69,
              address :Description,
              question_id: quesDetail[0].id,
              issue_date: date,
              from_time: time,
              to_time:toTime,
              from : 'inviteuser',
          }

          inviteFormSubmit(inviteInput);

       

      }
      
     

      
    render(){
        
        console.log('date', this.state.date);
        console.log('time', this.state.time);
        console.log('toTime', this.state.toTime);
        console.log('description', this.state.Description);

       
        return(
            <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column',justifyContent: 'center'}} behavior="padding" enabled   keyboardVerticalOffset={90}>
                <ScrollView style={styles.contentContainer}>
                    <View style={styles.container}>
                        <View style={styles.column}>
                                        <View style={{marginBottom:10}}>
                                            <Text style={{fontSize:25, textAlign:'center', marginBottom:20}}>Invite User</Text>
                                            {/* <GooglePlacesAutocomplete
                                                placeholder="Search"
                                                minLength={2} // minimum length of text to search
                                                autoFocus={false}
                                                returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
                                                listViewDisplayed="auto" // true/false/undefined
                                                fetchDetails={true}
                                                renderDescription={row => row.description} // custom description render
                                                onPress={(data, details = null) => {
                                                    console.log(data);
                                                    console.log(details);
                                                }}
                                                getDefaultValue={() => {
                                                    return ''; // text input default value
                                                }}
                                                query={{
                                                    // available options: https://developers.google.com/places/web-service/autocomplete
                                                    key: 'AIzaSyDMTKptN6y83AVDcXEszdy39NeUfywHWCU',
                                                
                                                    language: 'en', // language of the results
                                                    types: '(cities)', // default: 'geocode'
                                                }}
                                                styles={{
                                                    description: {
                                                    fontWeight: 'bold',
                                                    },
                                                    predefinedPlacesDescription: {
                                                    color: '#1faadb',
                                                    },
                                                }}
                                                currentLocation={true} // Will add a 'Current location' button at the top of the predefined places list
                                                currentLocationLabel="Current location"
                                                nearbyPlacesAPI="GooglePlacesSearch" // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
                                                GoogleReverseGeocodingQuery={{
                                                    // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
                                                }}
                                                GooglePlacesSearchQuery={{
                                                    // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
                                                    rankby: 'distance',
                                                    types: 'food',
                                                }}
                                                filterReverseGeocodingByTypes={[
                                                    'locality',
                                                    'administrative_area_level_3',
                                                ]} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
                                                predefinedPlaces={[homePlace, workPlace]}
                                                debounce={200}
                                                /> */}
                                                    <Text>Enter Address</Text>
                                                    <Textarea
                                                        containerStyle={styles.textareaContainer}
                                                        style={styles.textarea}
                                                        onChangeText={this.onChange}
                                                        defaultValue={this.state.text}
                                                        maxLength={300}
                                                        placeholder={'Enter Prayer Place Address'}
                                                        placeholderTextColor={'#c7c7c7'}
                                                        // underlineColorAndroid={'#c7c7c7'}
                                                        onChangeText ={Description => this.setState({
                                                            Description
                                                        })}

                                                    />
                                        </View> 
                                    
                                        <View>
                                            <Text>Select Date</Text>
                                            <DatePicker
                                                style={{width: '100%', marginTop:15}}
                                                date={this.state.date} //initial date from state
                                                // mode="date" //The enum of date, datetime and time
                                                placeholder="select date"
                                                format="DD-MM-YYYY"
                                                minDate={totalDate}
                                                maxDate="01-01-2025"
                                                confirmBtnText="Confirm"
                                                cancelBtnText="Cancel" 
                                                                                    
                                                customStyles={{
                                                    dateIcon: {
                                                    position: 'absolute',
                                                    right: 0,
                                                    top: 4,
                                                    marginLeft: 0
                                                    },
                                                    dateInput: {
                                                    marginLeft: 0
                                                    }
                                                }}
                                                onDateChange={(date) => {this.setState({date: date})}}
                                            />
                                        </View>

                                        <View style={{marginTop:20}}>
                                            <Text>From</Text>
                                            <DatePicker
                                                style={{width: '100%', marginTop:15}}
                                                date={this.state.time} //initial date from state
                                                mode="time" //The enum of date, datetime and time
                                                placeholder="select time"
                                                // format="moment.format('HH:mm:ss')"
                                                // minDate="01-01-2016"
                                                // maxDate="01-01-2019"
                                                confirmBtnText="Confirm"
                                                cancelBtnText="Cancel" 
                                                is24Hour={false}
                                                                                
                                                customStyles={{
                                                    dateIcon: {
                                                    position: 'absolute',
                                                    right: 0,
                                                    top: 4,
                                                    marginLeft: 0
                                                    },
                                                    dateInput: {
                                                    marginLeft: 0
                                                    }
                                                }}
                                                onDateChange={(time) => {this.setState({time: time})}}
                                            />
                                        </View>


                                        <View style={{marginTop:20}}>
                                            <Text>To</Text>
                                            <DatePicker
                                                style={{width: '100%', marginTop:15}}
                                                date={this.state.toTime} //initial date from state
                                                mode="time" //The enum of date, datetime and time
                                                placeholder="select time"
                                                // format="moment().format()"
                                                // minDate="01-01-2016"
                                                // maxDate="01-01-2019"
                                                confirmBtnText="Confirm"
                                                cancelBtnText="Cancel" 
                                                is24Hour={false}
                                                                                
                                                customStyles={{
                                                    dateIcon: {
                                                    position: 'absolute',
                                                    right: 0,
                                                    top: 4,
                                                    marginLeft: 0
                                                    },
                                                    dateInput: {
                                                    marginLeft: 0
                                                    }
                                                }}
                                                onDateChange={(toTime) => {this.setState({toTime: toTime})}}
                                            />
                                        </View>
                                        
                                            <TouchableOpacity style={[styles.chooseFileBtn, {marginTop:40}]} onPress={this.submitInvite}>
                                                <Text style={{fontSize:15, color:'#fff', alignSelf:'center'}}>Send Invite</Text>
                                            </TouchableOpacity>
                                            

                            
                                    </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        )
    }
}


function mapStateToProps(state){
    const{payloadInvite, isloadingInvite} = state.inviteFormReducer;
    const{payloadAllAnswer, isloadingAllAnswers} = state.answerReducer;
    console.log('state.InviteForm', state.InviteForm);
    console.log('answerReducerInvite', state.answerReducer);
    return{
        payloadInvite:payloadInvite,
        isloadingInvite:isloadingInvite,
        payloadAllAnswer:payloadAllAnswer,
        isloadingAllAnswers:isloadingAllAnswers,
    }
}


export default connect(mapStateToProps, {inviteFormSubmit, setInviteProp, dataInviteStatus, getAnswerDisplay, setAnswerProp, dataStatusAnsDislay})(InviteForm);

const styles = StyleSheet.create({
    contentContainer: {
        // paddingVertical: 20,
        marginBottom:50,
    },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,
        backgroundColor:'#FFFFFF',
    },
    column:{
        flex:1,
        flexDirection: 'column',
        width: '100%',
        paddingTop:4,
        paddingBottom:9

    },
    input: {

        width: '100%',
        // height: 50,
        padding: 10,

        borderBottomColor: '#CBCBCB',
        borderBottomWidth: 1,
    
    },
    chooseFileBtn:{
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 5,
        paddingBottom: 8,
        paddingLeft: 10,
        paddingRight: 10,
        width: '100%',
        height:30,
        color:'#fff',
    },
    textareaContainer: {
        height: 100,
        padding: 5,
        borderWidth:1,
        borderColor:'#CCCCCC',
        marginTop:20,
        
      },
      textarea: {
        textAlignVertical: 'top',  // hack android
        // height: 170,
        fontSize: 14,
        color: '#333',
      },
})
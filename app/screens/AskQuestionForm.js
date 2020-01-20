import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, TextInput, ScrollView, KeyboardAvoidingView} from 'react-native';
import Dialog, { SlideAnimation, DialogContent } from 'react-native-popup-dialog';
import { Dropdown } from 'react-native-material-dropdown';
import Textarea from 'react-native-textarea';
import {connect} from 'react-redux';
import {askQuestionDataSubmit, dataStatus, setAskQuestionProp} from '../redux/actions/askQuestion';
// import {getCountry, dataStatusCountry} from '../redux/actions/getCountry';
// import {getStateList, dataStateStatus} from '../redux/actions/getState';
// import {getCityList, dataStatusCity} from '../redux/actions/getCity';

import { getCountryOnSearch, dataStatusCountry } from '../redux/actions/getCountry';
import { getStateOnSearch, dataStateStatus } from '../redux/actions/getState';
import { getCityOnSearch, dataStatusCity } from '../redux/actions/getCity';
import SearchableDropdown from 'react-native-searchable-dropdown';
// import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scrollview'

class AskQuestionForm extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            Title: '',
            Description: '',
            Country:'',
            State:'',
            City:'',
            Error:'',
            visible:false,

        };
    }
    
          componentDidMount(){
            // this.props.getCountry();
            // this.props.dataStatusCountry();
          }


          
      //Country Data OnSearch

      callCountryOnSearch = (e) => {
        console.log('call Country', e);
        this.props.getCountryOnSearch(e);
        this.props.dataStatusCountry();

      }
      callItem = (data) => {
        console.log('data', data.id);
        console.log('data', data.name);
        key = data.id
        console.log('key', key);
        this.setState({
          Country: data.name
        })
      }
      
      //State Data OnSearch
      callStateOnSearch = (stateKeyword) => {
        // alert(stateKeyword + key);
        console.log('Country Id', key);
        console.log('state Keyword', stateKeyword);
        this.props.getStateOnSearch(key, stateKeyword);
        this.props.dataStateStatus();

      }
      callStateItem = (selectedStateValue) => {
        console.log('selectedStateValue', selectedStateValue.name);
        console.log('selectedStateId', selectedStateValue.id); 
        key1 = selectedStateValue.id;
        this.setState({
          State:selectedStateValue.name
        })
      }

      //City Data Onsearch
      callCityOnSearch = (cityKeyword)=>{
        console.log('cityKeyword', cityKeyword);
        this.props.getCityOnSearch(key1, cityKeyword);
        this.props.dataStatusCity();

      }

      callCityItem = (selectedCityValue) =>{
        console.log('selectedCityValue', selectedCityValue.name)
        this.setState({
          City:selectedCityValue.name
        })
      }



           //Country Data Event
           getCountryListEvent=(e, index, data)=>{
            console.log('e', e);
            console.log('index', data[index].id);
            console.log('data', data[index].value);
            this.props.getStateList(data[index].id);
            this.props.dataStateStatus();
            this.setState({
              Country:data[index].value
            })
           
          }
          getStateListEvent=(e, index, data)=>{
            console.log('eStates', e);
            console.log('indexStates', data[index].id);
            console.log('dataStates', data[index].value);
            this.props.getCityList(data[index].id);
            this.props.dataStatusCity();
            this.setState({
              State:data[index].value
            })
          }
          cityEvent=(e, index, data)=>{
            console.log('getCity', data[index].value);
            this.setState({
              City:data[index].value
            })

          }

      validate=()=>{
        console.log("Data");
        const {Title, Description, Country, State, City} = this.state;
    
        if(Title == ""){
    
          this.setState({
            Error: "Please Fill the Title"
          })
    
        }
        else if(Description == ""){
    
          this.setState({
            Error: "Please Fill the Description"
          })
    
        }
        else if(Country == ""){
            this.setState({
                Error: "Please Choose Country"
              })

        }
        else if(State == ""){
            this.setState({
                Error: "Please Choose State"
              })

        }
        else if(City == ""){
            this.setState({
                Error: "Please Choose City"
            })

        }
        else{
          console.log("Data FillUp");
        }
        var askQuestionInput={
          title:this.state.Title,
          description:this.state.Description,
          country:this.state.Country,
          state:this.state.State,
          city:this.state.City,

        }
        console.log('this.state.title', this.state.title);
        console.log('askQuestionInput', askQuestionInput);

        askQuestionDataSubmit(askQuestionInput);
      }

      render(){
        console.log('Country', this.state.Country);
        console.log('State', this.state.State);
        console.log('City', this.state.City);
      const{payloadCountry, isloadingStateCity} = this.props;
      const {payloadStateList, isloadingState} = this.props;
      const {payloadCityList, isloadingCity} = this.props;
           //Getting Country List
           let payloadStateCityData = '';
           let countryListArr = [];
           let keyArray = [];
           if(isloadingStateCity){
               payloadStateCityData = payloadCountry.length <= 0 ? [] : payloadCountry.data.message
               payloadStateCityData.map((getCountryList)=>{
                   countryListArr.push(getCountryList);
                    // console.log('countryListArr', countryListArr);
                   //  console.log('countryListArrId', countryListArr.id);
                   countryListArr.map((value, key)=>{
   
                       // console.log('key', key);
                        keyArray.push(key);
                       // console.log('keyArray', keyArray);
                       currentValue =(e)=>{
                           // console.log('Current Value', e.target.value);
                           this.setState({
                               countryId:e.target.value,
                             })
                       }
   
                   });
               })
           };
       
   
   
           //Getting States List
           let payloadStateData = '';
           let stateListArr = [];
           if(isloadingState){
               payloadStateData = payloadStateList.length <= 0 ? [] : payloadStateList.data.message
               stateListArr = payloadStateData;
              //  console.log('stateListArr', stateListArr);
           }
   
           //Getting City List
           // console.log('payloadCityList', payloadCityList, isloadingCity);
           let payloadCityData = '';
           let cityListArr = [];
           if(isloadingCity){
               payloadCityData = payloadCityList.length <= 0 ? [] : payloadCityList.data.message
              //  console.log('payloadCityData', payloadCityData);
               cityListArr=payloadCityData;
              //  console.log('cityListArr', cityListArr);
   
          }
        return(
            // <View>
               <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column',justifyContent: 'center',}} behavior="padding" enabled   keyboardVerticalOffset={90}>
                  <ScrollView contentContainerStyle={styles.contentContainer} keyboardShouldPersistTaps={true}>  
                  
                        <Image  style={styles.askBgImage} source={require('../../assets/Images/ask-qus.png')} />
                      
                        <View style={styles.askQuesShadow}>
                            <View style={styles.container}>
                                <View style={styles.askQuesWrapper}>
                                  
                                      {/* <Text style={styles.leftIconCss}>
                                            <AntDesign name="arrowleft" style={{height:25, width:25, fontSize:25, padding:20}} onPress={() => this.props.navigation.goBack()} />                              
                                      </Text> */}
                                    {/* <Text style={styles.askQuesTitle}>Ask a question</Text> */}
                                  
                                      <View style={styles.questionIconOuter}>
                                      <Image  style={styles.questionMarkImg} source={require('../../assets/Images/question-mark.png')} />
                                      </View>
                                </View>
                            </View>
                        </View>

                        <View style={styles.container}>
                              <View style={styles.column}>
                                    <View>
                                      <Text
                                        onPress={() => {
                                          this.setState({ visible: true });
                                        }}
                                        style={{alignSelf:'center', marginBottom:20, textDecorationLine:'underline', color:'#007ED7'}}
                                        >Before ask question please read guidelines</Text>
                                      <Dialog
                                        visible={this.state.visible}
                                        dialogAnimation={new SlideAnimation({
                                          slideFrom: 'bottom',
                                        })}
                                        onTouchOutside={() => {
                                          this.setState({ visible: false });
                                        }}
                                      >
                                        <DialogContent style={{width:'90%'}}>
                                          <Text style={{padding:20}}>
                                            Lorem ipsum, in graphical and textual context,
                                            refers to filler text that is placed in a document or visual presentation.
                                            Lorem ipsum is derived from the Latin "dolorem ipsum" roughly translated as "pain itself."

                                          </Text>
                                        
                                        </DialogContent>
                                      </Dialog>
                                    </View>
                                    <Text style={{color: 'red', marginTop:20}}>{this.state.Error}</Text>    
                                
                                        <TextInput
                                          value={this.state.Title}
                                          placeholder={'Title'}
                                          style={styles.input}
                                          onChangeText={Title => this.setState({ Title })}
                                        />
                                        <Textarea
                                            containerStyle={styles.textareaContainer}
                                            style={styles.textarea}
                                            onChangeText={this.onChange}
                                            defaultValue={this.state.text}
                                            maxLength={120}
                                            placeholder={'Description'}
                                            placeholderTextColor={'#c7c7c7'}
                                            // underlineColorAndroid={'#c7c7c7'}
                                            onChangeText={Description => this.setState({ Description })}
                                          />
                                          <View style={{flexDirection:'column'}}>
                                            <View style={styles.spaceTop}>
                                              {/* <Dropdown
                                                label='Select Country'
                                                data={countryListArr}
                                                containerStyle={{width:'100%', height:50}}
                                                onChangeText={this.getCountryListEvent}
                                              /> */}
                                                <SearchableDropdown
                                                    onTextChange={this.callCountryOnSearch}
                                                    //On text change listner on the searchable input
                                                    onItemSelect={this.callItem}
                                                    //onItemSelect called after the selection from the dropdown
                                                    containerStyle={{ padding: 5 }}
                                                    //suggestion container style
                                                    textInputStyle={{
                                                      //inserted text style
                                                      padding: 12,
                                                      borderWidth: 1,
                                                      borderColor: '#ccc',
                                                      backgroundColor: '#FAF7F6',
                                                    }}
                                                    itemStyle={{
                                                      //single dropdown item style
                                                      padding: 10,
                                                      marginTop: 2,
                                                      backgroundColor: '#FAF9F8',
                                                      borderColor: '#bbb',
                                                      borderWidth: 1,
                                                    }}
                                                    itemTextStyle={{
                                                      //single dropdown item's text style
                                                      color: '#222',
                                                    }}
                                                    itemsContainerStyle={{
                                                      //items container style you can pass maxHeight
                                                      //to restrict the items dropdown hieght
                                                      maxHeight: '100%',
                                                    }}
                                                    items={countryListArr}
                                                    //mapping of item array
                                                    defaultIndex={2}
                                                    //default selected item index
                                                    placeholder="Enter Country"
                                                    //place holder for the search input
                                                    resetValue={false}
                                                    //reset textInput Value with true and false state
                                                    underlineColorAndroid="transparent"
                                                  //To remove the underline from the android input
                                                />

                                            </View>
                                            <View style={styles.spaceTop}>
                                                  {/* <Dropdown
                                                    label='Select State'
                                                    data={stateListArr}
                                                    containerStyle={{width:'100%', height:50}}
                                                    onChangeText={this.getStateListEvent}

                                                  /> */}
                                                  <SearchableDropdown
                                                    // setSort={(item, searchedText)=> item.name.toLowerCase().startsWith(searchedText.toLowerCase())}
                                                    onTextChange={this.callStateOnSearch}
                                                    //On text change listner on the searchable input
                                                    onItemSelect={this.callStateItem}
                                                    //onItemSelect called after the selection from the dropdown
                                                    containerStyle={{ padding: 5 }}
                                                    //suggestion container style
                                                    textInputStyle={{
                                                      //inserted text style
                                                      padding: 12,
                                                      borderWidth: 1,
                                                      borderColor: '#ccc',
                                                      backgroundColor: '#FAF7F6',
                                                    }}
                                                    itemStyle={{
                                                      //single dropdown item style
                                                      padding: 10,
                                                      marginTop: 2,
                                                      backgroundColor: '#FAF9F8',
                                                      borderColor: '#bbb',
                                                      borderWidth: 1,
                                                    }}
                                                    itemTextStyle={{
                                                      //single dropdown item's text style
                                                      color: '#222',
                                                    }}
                                                    itemsContainerStyle={{
                                                      //items container style you can pass maxHeight
                                                      //to restrict the items dropdown hieght
                                                      maxHeight: '100%',
                                                    }}
                                                    items={stateListArr}
                                                    //mapping of item array
                                                    defaultIndex={2}
                                                    //default selected item index
                                                    placeholder="Enter State"
                                                    //place holder for the search input
                                                    resetValue={false}
                                                    //reset textInput Value with true and false state
                                                    underlineColorAndroid="transparent"
                                                  //To remove the underline from the android input
                                                  />
                                                </View>
                                          <View style={styles.spaceTop}>
                                              {/* <Dropdown
                                                label='Select City'
                                                data={cityListArr}
                                                containerStyle={{width:'100%', height:50}}
                                                onChangeText={this.cityEvent}
                                              /> */}
                                                <SearchableDropdown
                                                  // setSort={(item, searchedText)=> item.name.toLowerCase().startsWith(searchedText.toLowerCase())}
                                                  onTextChange={this.callCityOnSearch}
                                                  //On text change listner on the searchable input
                                                  onItemSelect={this.callCityItem}
                                                  //onItemSelect called after the selection from the dropdown
                                                  containerStyle={{ padding: 5 }}
                                                  //suggestion container style
                                                  textInputStyle={{
                                                    //inserted text style
                                                    padding: 12,
                                                    borderWidth: 1,
                                                    borderColor: '#ccc',
                                                    backgroundColor: '#FAF7F6',
                                                  }}
                                                  itemStyle={{
                                                    //single dropdown item style
                                                    padding: 10,
                                                    marginTop: 2,
                                                    backgroundColor: '#FAF9F8',
                                                    borderColor: '#bbb',
                                                    borderWidth: 1,
                                                  }}
                                                  itemTextStyle={{
                                                    //single dropdown item's text style
                                                    color: '#222',
                                                  }}
                                                  itemsContainerStyle={{
                                                    //items container style you can pass maxHeight
                                                    //to restrict the items dropdown hieght
                                                    maxHeight: '100%',
                                                  }}
                                                  items={cityListArr}
                                                  //mapping of item array
                                                  defaultIndex={2}
                                                  //default selected item index
                                                  placeholder="Enter City"
                                                  //place holder for the search input
                                                  resetValue={false}
                                                  //reset textInput Value with true and false state
                                                  underlineColorAndroid="transparent"
                                                //To remove the underline from the android input
                                                />
                                              </View> 
                                            </View>
                                                          <View style={{alignSelf:'flex-start', marginTop:50, marginBottom:50}}> 
                                                              <Text style={styles.loginBtn} onPress={this.validate}>
                                                                Submit
                                                              </Text>
                                                          </View>
                                </View>
                        </View>
                                        
                </ScrollView>  
              </KeyboardAvoidingView>                      
            // </View>

        )
    }
}

function mapStateToProps(state){
  // console.log('state.askQuestionReducer', state.askQuestionReducer);
  const {payload, isloadingComplete} = state.askQuestionReducer;
  const {payloadCountry, isloadingStateCity} = state.getCountryReducer;
  // console.log('state.getCountryReducerAskQuestion', state.getCountryReducer);
  const {payloadStateList, isloadingState} = state.getStateReducer;
  // console.log('state.getStateReducer', state.getStateReducer);
  const{payloadCityList, isloadingCity} = state.getCityReducer;
  // console.log('state.getCityReducer',  state.getCityReducer);
  return{
    payload:payload,
    isloadingComplete:isloadingComplete,
    payloadCountry:payloadCountry,
    isloadingStateCity:isloadingStateCity,
    payloadStateList:payloadStateList,
    isloadingState:isloadingState,
    payloadCityList:payloadCityList,
    isloadingCity:isloadingCity,
  }

}
export default connect(mapStateToProps, {askQuestionDataSubmit, dataStatus, setAskQuestionProp, getCountryOnSearch, dataStatusCountry, getStateOnSearch, dataStateStatus, getCityOnSearch, dataStatusCity })(AskQuestionForm);

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: 0,
  },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,

    },
    column:{
        flex:1,
        flexDirection: 'column',
        width: '100%',
        paddingTop:4,
        paddingBottom:9

    },
    row:{
        flex:1,
        flexDirection: 'row',

    },
    rowNew:{
        flex:1,
        flexDirection: 'row',
        marginTop:-30

    },
    input: {
        width: '100%',
        height: 40,
        padding: 10,
        marginBottom: 20,
        borderBottomColor: '#CBCBCB',
        borderBottomWidth: 1,
    
      },
      inputDiffCase: {
        flex:1,
        width: '100%',
        height: 44,
        padding: 10,
        borderBottomColor: '#CBCBCB',
        borderBottomWidth: 1,
        marginTop:30
    
      },
      inputDiffCity: {
        flex:1,
        width: '100%',
        height: 44,
        padding: 10,
        borderBottomColor: '#CBCBCB',
        borderBottomWidth: 1,
        marginTop:30,
        marginLeft:20
    
      },
    askBgImage:{
        height:200,
        position:'relative'
    },
    askQuesShadow:{
        height:200,
        width:'100%',
        backgroundColor: '#F36523',
        position:'absolute',
        top:0, 
        left:0, 
        right:0, 
        bottom:0, 
        opacity:0.8
    },
    askQuesWrapper:{
        flex:1,
        marginTop:20
    },
    questionIconOuter:{
        backgroundColor:'#ffffff',
        borderWidth:1, 
        borderColor:'#ffffff',
        resizeMode: 'contain', 
        alignItems:'center', 
        justifyContent:'center', 
        marginTop:20, 
        height:100, 
        borderRadius: 10, 
        width:100, 
        marginLeft:20
    },

    questionMarkImg:{
        height:70,
        width:70,
         borderRadius:30,
    },
    askQuesTitle:{
        color:'#ffffff',
        fontSize:21,
        fontWeight:'bold'
    },
    leftIconCss: {
        color: '#fff',
        fontSize: 30,
        position:'absolute',
        left:-90
    
    },
    loginBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 18,
        paddingRight: 18,
        width: '100%',
        textAlign: 'center',
      },
      textareaContainer: {
        height: 60,
        padding: 5,
        borderBottomWidth:1,
        borderBottomColor:'#C1C1C1',
        marginBottom:0,
        // backgroundColor: '#F5FCFF',
      },
      textarea: {
        textAlignVertical: 'top',  // hack android
        height: 170,
        fontSize: 14,
        color: '#333',
      },
      spaceTop:{
        marginTop:20
      }

})
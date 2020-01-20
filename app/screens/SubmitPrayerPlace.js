import React from 'react';
import { TextInput, View, StyleSheet, Text, TouchableOpacity, ScrollView, Image, KeyboardAvoidingView } from 'react-native';
// import {ImagePicker, Permissions, Constants} from 'expo';
import { Dropdown } from 'react-native-material-dropdown';
import * as ImagePicker from 'expo-image-picker';
import { connect } from 'react-redux';
import { submitPrayerPlaceForm, dataStatus, setSubmitPrayerProp } from '../redux/actions/SubmitPrayerForm';
import { getCountryOnSearch, dataStatusCountry } from '../redux/actions/getCountry';
import { getStateOnSearch, dataStateStatus } from '../redux/actions/getState';
// import { getCityList, dataStatusCity } from '../redux/actions/getCity';
import { getCityOnSearch, dataStatusCity } from '../redux/actions/getCity';
// import SearchableDropdown from 'react-native-searchable-dropdown';
import SearchableDropdown from 'react-native-searchable-dropdown';
import Loader from '../components/Loader';

var key;
var key1;
//Item array for the dropdown
var items = [
  {
    id: 1,
    name: 'JavaScript',
  },
  {
    id: 2,
    name: 'Java',
  },
  {
    id: 3,
    name: 'Ruby',
  },
  {
    id: 4,
    name: 'React Native',
  },
  {
    id: 5,
    name: 'PHP',
  },
  {
    id: 6,
    name: 'Python',
  },
  {
    id: 7,
    name: 'Go',
  },
  {
    id: 8,
    name: 'Swift',
  },
];
class SubmitPrayerPlace extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      Name: '',
      Email: '',
      Building: '',
      Subject: '',
      Description: '',
      Country: '',
      State: '',
      City: '',
      Error: '',
      image: null,
      form: 'prayplace',
      pickerResult: null,
      avatarSource: '',
      firstQuery: '',
      search: '',
      selectedItems: [],
    };

  }

  componentDidMount() {
    this.getPermissionAsync();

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



  // Get Country List
  // getCountryListEvent = (e, index, data) => {
  //   console.log('e', e);
  //   console.log('index', data[index].id);
  //   console.log('data', data[index].value);
  //   this.props.getStateList(data[index].id);
  //   this.props.dataStateStatus();
  //   this.setState({
  //     Country: data[index].value
  //   })

  // }



  // getStateListEvent = (e, index, data) => {
  //   console.log('eStates', e);
  //   console.log('indexStates', data[index].id);
  //   console.log('dataStates', data[index].value);
  //   this.props.getCityList(data[index].id);
  //   this.props.dataStatusCity();
  //   this.setState({
  //     State: data[index].value
  //   })
  // }


  // cityEvent = (e, index, data) => {
  //   console.log('getCity', data[index].value);
  //   this.setState({
  //     City: data[index].value
  //   })

  // }


  getPermissionAsync = async () => {
    if (Constants.platform.ios) {
      const { status } = await Permissions.askAsync(Permissions.CAMERA_ROLL);
      if (status !== 'granted') {
        alert('Sorry, we need camera roll permissions to make this work!');
      }
    }
  }

  _pickImage = async () => {
    console.log("PickImage");
    const result = await ImagePicker.launchImageLibraryAsync({
      // mediaTypes: await ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      base64: true,
      aspect: [4, 3],
      quality: 0.7,
    });
    if (!result.cancelled) {
      this.setState({ image: result.uri });
    }
  };

  getImage = () => {
    console.log('getImage')

  }
  _submitForm = () => {
    console.log('Coming data here')
    const { Name, Email, Building, Subject, Description, Country, State, City, Image, Error, pickerResult } = this.state;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    // const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
    if (Name == "") {

      this.setState({
        Error:
          "Please Fill the First name"
      })
    }
    else if (Email == "") {

      this.setState({ Error: "Please Fill the Email" })
    }
    else if (emailRegex.test(Email) == false) {
      this.setState({ Error: "Please Enter Valid Email" })

    }
    else if (Building == "") {

      this.setState({ Error: "Please Fill the Building" })
    }
    else if (Subject == "") {

      this.setState({ Error: "Please Fill the Subject" })
    }
    else if (Description == "") {

      this.setState({ Error: "Please Fill the Subject" })
    }
    else if (Country == "") {

      this.setState({ Error: "Please Fill the Country" })
    }
    else if (State == "") {

      this.setState({ Error: "Please Fill the State" })
    }
    else if (City == "") {

      this.setState({ Error: "Please Fill the City" })
    }
    else {
      //  alert("Please Your Form Is Submitted Successfully");
      console.log("End To Validation");
    }
    submitInput = {
      name: this.state.Name,
      email: this.state.Email,
      address: this.state.Building,
      subject: this.state.Subject,
      description: this.state.Description,
      country: this.state.Country,
      state: this.state.State,
      city: this.state.City,
      image: this.state.image,
      form: this.state.form,

    }
    submitPrayerPlaceForm(submitInput);


  };
  render() {
    console.log('this.state.selectedItems', this.state.selectedItems);
    const { image } = this.state;
    console.log('imageeeeeeeeeeeeeeeeeeeee', image);
    console.log('Country', this.state.Country);
    console.log('State', this.state.State);
    console.log('City', this.state.City);
    const { payloadCountry, isloadingStateCity } = this.props;
    const { payloadStateList, isloadingState } = this.props;
    const { payloadCityList, isloadingCity } = this.props;
    //Getting Country List
    let payloadStateCityData = '';
    let countryListArr = [];
    let keyArray = [];
    if (isloadingStateCity) {
      console.log('payloadCountry', payloadCountry.data.message);
      payloadStateCityData = payloadCountry.length <= 0 ? [] : payloadCountry.data.message
      payloadStateCityData.map((getCountryList) => {
        countryListArr.push(getCountryList);
        console.log('countryListArr', countryListArr);
        //  console.log('countryListArrId', countryListArr.id);
        countryListArr.map((value, key) => {

          // console.log('key', key);
          keyArray.push(key);
          // console.log('keyArray', keyArray);
          currentValue = (e) => {
            // console.log('Current Value', e.target.value);
            this.setState({
              countryId: e.target.value,
            })
          }

        });
      })
    };



    //Getting States List
    let payloadStateData = '';
    let stateListArr = [];
    if (isloadingState) {
      payloadStateData = payloadStateList.length <= 0 ? [] : payloadStateList.data.message
      stateListArr = payloadStateData;
       console.log('stateListArr', stateListArr);
    }

    //Getting City List
    // console.log('payloadCityList', payloadCityList, isloadingCity);
    let payloadCityData = '';
    let cityListArr = [];
    if (isloadingCity) {
      payloadCityData = payloadCityList.length <= 0 ? [] : payloadCityList.data.message
      console.log('payloadCityData', payloadCityData);
      cityListArr = payloadCityData;
      console.log('cityListArr', cityListArr);

    }

    return (
      // <View style={{ backgroundColor: '#F36523' }}>
          <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column',justifyContent: 'center'}} behavior="padding" enabled   keyboardVerticalOffset={90}>
            <ScrollView keyboardShouldPersistTaps="always" style={styles.contentContainer} >
              <View style={styles.container}>

                <View style={styles.column}>
                  <Text style={{ color: 'red', textAlign: 'center' }}>{this.state.Error}</Text>
                  <Text>{this.state.Error}</Text>

                  <TextInput
                    value={this.state.Name}
                    placeholder={'Your Name'}
                    style={styles.input}
                    onChangeText={Name => this.setState({ Name })}

                  />

                  <TextInput
                    placeholder={'Your Email'}
                    style={styles.input}
                    value={this.state.Email}
                    onChangeText={Email => this.setState({ Email })}

                  />
                  <TextInput
                    placeholder={'Building/Restaurant Name/Address'}
                    style={styles.input}
                    value={this.state.Building}
                    onChangeText={Building => this.setState({ Building })}
                  />
                  <TextInput
                    placeholder={'Subject'}
                    style={styles.input}
                    value={this.state.Subject}
                    onChangeText={Subject => this.setState({ Subject })}
                  />
                  <TextInput
                    placeholder={'Description and/or How to go about finding it'}
                    style={[styles.input, { marginBottom: 20 }]}
                    value={this.state.Description}
                    onChangeText={Description => this.setState({ Description })}
                  />
                    {/* Get Country Search Dropdown */}
                  <View style={{ marginTop: 15 }}>
                    {/* <Dropdown
                                    label='Select Country'
                                    data={countryListArr}
                                    containerStyle={{ width: '100%', height: 50 }}
                                    onChangeText={this.getCountryListEvent}
                                  /> */}

                    {/* Expo */}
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
                    {/* Get State Search Dropdown */}
                  <View style={{ marginTop: 20 }}>
                    {/* <Dropdown
                      label='Select State'
                      data={stateListArr}
                      containerStyle={{ width: '100%', height: 50 }}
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
                  {/* Get City Search Dropdown */}
                  <View style={{ flex: 1, marginTop: 20 }}>
                    {/* <Dropdown
                      label='Select City'
                      data={cityListArr}
                      containerStyle={{ width: '100%', height: 50 }}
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
                  <TouchableOpacity

                    onPress={this._pickImage}
                    style={styles.chooseFileBtn}
                  >
                    <Text style={{ fontSize: 14, color: '#fff' }}>Choose File</Text>
                  </TouchableOpacity>
                    {image && <Image source={{ uri: this.state.image }} style={{ width: 300, height: 300 }} />}
                  <TouchableOpacity onPress={this._submitForm}>
                    <Text style={styles.loginBtn}>
                      Submit
                    </Text>
                  </TouchableOpacity>
                </View>

              </View>
            </ScrollView>
          </KeyboardAvoidingView>

      //  </View> 
    )
  }
}


const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: 20,
    borderTopLeftRadius: 100,
    backgroundColor: '#FFFFFF',

  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingLeft: 10,
    paddingRight: 10,
  },
  column: {
    flex: 1,
    flexDirection: 'column',
    width: '100%',
    paddingTop: 4,
    paddingBottom: 9

  },
  row: {
    flex: 1,
    flexDirection: 'row',

  },
  input: {
    width: '100%',
    height: 44,
    padding: 10,
    marginBottom: 20,
    borderBottomColor: '#CBCBCB',
    borderBottomWidth: 1,

  },
  inputTwo: {
    flex: 1,
    width: '100%',
    height: 44,
    padding: 10,
    borderBottomColor: '#CBCBCB',
    borderBottomWidth: 1,

  },

  loginBtn: {
    color: '#fff',
    borderRadius: 20,
    backgroundColor: '#F26422',
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 18,
    paddingRight: 18,
    width: 110,
    textAlign: 'center',
    marginTop: 30,
    marginBottom:30
  },
  chooseFileBtn: {
    borderRadius: 20,
    backgroundColor: '#F26422',
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 18,
    paddingRight: 18,
    width: 110,
    height: 35,
    textAlign: 'center',
    marginTop: 40

  },
  btnSpaceTopLogin: {
    marginTop: 20
  },
  spaceTop: {
    marginTop: 20
  },
  searchContainer: {
    backgroundColor: '#fff',
  }
})

function mapStateToProps(state) {
  console.log('state.submitPrayerReducer', state.submitPrayerReducer);
  const { payload, isloadingComplete } = state.submitPrayerReducer;
  const { payloadCountry, isloadingStateCity } = state.getCountryReducer;
  // console.log('state.getCountryReducerAskQuestion', state.getCountryReducer);
  const { payloadStateList, isloadingState } = state.getStateReducer;
  console.log('state.getStateReducer', state.getStateReducer);
  const { payloadCityList, isloadingCity } = state.getCityReducer;
  console.log('state.getCityReducer',  state.getCityReducer);
  return {
    payload: payload,
    isloadingComplete: isloadingComplete,
    payloadCountry: payloadCountry,
    isloadingStateCity: isloadingStateCity,
    payloadStateList: payloadStateList,
    isloadingState: isloadingState,
    payloadCityList: payloadCityList,
    isloadingCity: isloadingCity,
  }
}

export default connect(mapStateToProps, { submitPrayerPlaceForm, dataStatus, setSubmitPrayerProp, getCountryOnSearch, dataStatusCountry, getStateOnSearch, dataStateStatus, getCityOnSearch, dataStatusCity })(SubmitPrayerPlace);
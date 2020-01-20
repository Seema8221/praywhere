import React from 'react';
import { View, StyleSheet, Text, ImageBackground, TouchableOpacity, Image, TextInput, ScrollView, KeyboardAvoidingView, AsyncStorage, Platform } from 'react-native';
import { Entypo, MaterialCommunityIcons } from '@expo/vector-icons';
import { Dropdown } from 'react-native-material-dropdown';
import { Divider } from 'react-native-elements';
import { submitUserDetail, dataStatus } from '../redux/actions/myProfile';
// import {getCountry, dataStatusCountry} from '../redux/actions/getCountry';
// import {getStateList, dataStateStatus} from '../redux/actions/getState';
// import {getCityList, dataStatusCity} from '../redux/actions/getCity';
import { getUserAllData, dataStatusUser } from '../redux/actions/getUserDetail';
import { getCountryOnSearch, dataStatusCountry } from '../redux/actions/getCountry';
import { getStateOnSearch, dataStateStatus } from '../redux/actions/getState';
import { getCityOnSearch, dataStatusCity } from '../redux/actions/getCity';
import SearchableDropdown from 'react-native-searchable-dropdown';
import { connect } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import * as Permissions from 'expo-permissions';
import Dialog, { SlideAnimation, DialogContent } from 'react-native-popup-dialog';
import axios from 'axios';

class MyNewProfile extends React.Component {
    state = {
        edit: false,
        update: false,
        country: '',
        states: '',
        city: '',
        name: '',
        email: '',
        keyArray: '',
        image: null,
        Error: '',
        profileEdit: false,
        oldPwd: '',
        newPwd: '',
        emailError: '',
        profileToken: '',
        placeholderState:'',
        placeholderCity:'',
        hideShowState:false,
        hideShowCity:false,

    }

    //Image Picker
    _pickImage= async ()=>{
        console.log("PickImage");
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            base64: true,
            aspect: [4, 3],
            quality: 0.7,
        });

        if (!result.cancelled) {
            this.setState({ image: result.uri });
        }
        // else {
        //     alert("Some Error while choose Image");

        // }
    };


    //Country Data OnSearch

    callCountryOnSearch = (e) => {
        console.log('call Country', e);
        this.props.getCountryOnSearch(e);
        this.props.dataStatusCountry();

        this.setState({
            hideShowState:true,
            placeholderState:'Enter State'
        })

    }
    callItem = (data) => {
        console.log('data', data.id);
        console.log('data', data.name);
        key = data.id
        console.log('key', key);
        this.setState({
            country: data.name
        })
    }

    //State Data OnSearch
    callStateOnSearch = (stateKeyword) => {
        // alert(stateKeyword + key);
        console.log('Country Id', key);
        console.log('state Keyword', stateKeyword);
        this.props.getStateOnSearch(key, stateKeyword);
        this.props.dataStateStatus();
        this.setState({
            hideShowCity:true,
            placeholderCity:'Enter City'
        })
    }
    callStateItem = (selectedStateValue) => {
        console.log('selectedStateValue', selectedStateValue.name);
        console.log('selectedStateId', selectedStateValue.id);
        key1 = selectedStateValue.id;
        this.setState({
            states: selectedStateValue.name
        })
    }

    //City Data Onsearch
    callCityOnSearch = (cityKeyword) => {
        console.log('cityKeyword', cityKeyword);
        this.props.getCityOnSearch(key1, cityKeyword);
        this.props.dataStatusCity();

    }

    callCityItem = (selectedCityValue) => {
        console.log('selectedCityValue', selectedCityValue.name)
        this.setState({
            city: selectedCityValue.name
        })
    }
    //Create Profile
    
    createProfile=()=>{
        const {country, states, city, image, name, email} = this.state;
        if(name == ""){
            this.setState({
                Error:'Please Enter Name'
            })
        }
        else if(email == ""){
            this.setState({
                Error:"Please Enter email"
            })
        }
        else if(country == ""){
            this.setState({
                Error:"Please Enter country"
            })

        }
        else if(states == ""){
            this.setState({
                Error:"Please Enter States"
            })
        }
        else if(city == ""){
            this.setState({
                Error:"Please Enter city"
            })
        }
        else if(image == null || image == 'null'){
            this.setState({
                Error:alert("Please Choose Image")
            })

        }
        else{
            console.log('Data Collected');
        }
        console.log('My Frofile Submit');
            data={
            name:this.state.name,
            email:this.state.email,
            country:this.state.country,
            state:this.state.states,
            city:this.state.city,
            image: this.state.image,

        }
        console.log('data.country', data.country);
        console.log('data.state', data.state);
        console.log('data.city', data.city);
        submitUserDetail(data);
    }


    render() {
        const { payload, isloadingComplete } = this.props;
        const { payloadCountry, isloadingStateCity } = this.props;
        const { payloadStateList, isloadingState } = this.props;
        const { payloadCityList, isloadingCity } = this.props;
        const { payloadUser, isloadingCompleteUser } = this.props;
        console.log('payloadUser', payloadUser);
        const {name, email, country, states, city, image } = this.state;
        console.log('All Feilds', name, email, country, states, city, image);
        //Getting Country List
        let payloadStateCityData = '';
        let countryListArr = [];
        let keyArray = [];
        if (isloadingStateCity) {
            payloadStateCityData = payloadCountry.length <= 0 ? [] : payloadCountry.data.message
            payloadStateCityData.map((getCountryList) => {
                countryListArr.push(getCountryList);
                countryListArr.map((value, key) => {
                    keyArray.push(key);
                    currentValue = (e) => {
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
        if(isloadingState){
            payloadStateData = payloadStateList.length <= 0 ? [] : payloadStateList.data.message
            stateListArr = payloadStateData;
        }


        //Getting City List
        let payloadCityData = '';
        let cityListArr = [];
        if(isloadingCity){
            payloadCityData = payloadCityList.length <= 0 ? [] : payloadCityList.data.message
            cityListArr=payloadCityData;
        } 

        return (
            <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column', justifyContent: 'center' }} behavior="padding" enabled keyboardVerticalOffset={90}>
                <ScrollView keyboardShouldPersistTaps="always" style={styles.contentContainer} >
                    {/* Create Profile */}
                    <ImageBackground source={require('../../assets/Images/header.png')} style={{ width: '100%', position: 'relative', paddingTop: 40, paddingBottom: 30 }}>
                        <TouchableOpacity style={styles.editProfileBtn}>
                            <Text style={{ fontSize: 12, color: '#fff' }}>Create Profile</Text>
                        </TouchableOpacity>
                        <View style={styles.container}>
                            <Image source={{ uri: this.state.image }} style={styles.profilePic} />
                            <Entypo name="camera" style={{ fontSize: 20, color: '#fff', position: 'relative', right: -40, bottom: 10, top: -25 }} onPress={this._pickImage} />

                        </View>
                    </ImageBackground>
                    <View style={styles.container}>
                        <View style={styles.dropDownContainer}>

                            <TextInput
                                onChangeText={name => this.setState({ name })}
                                placeholder={'Enter Name'}
                                style={[styles.txtBoxCss, {marginTop:0}]}

                            />

                            <TextInput
                                onChangeText={email => this.setState({ email })}
                                placeholder={'Enter Email'}
                                style={styles.txtBoxCss}

                            />
                        </View>

                        <View style={styles.dropDownContainer}>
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

                        <View style={styles.dropDownContainer}>
                            {!this.state.hideShowState ? <Text style={{width:'99%', height:1, color:'#000', backgroundColor:'#D9D9D9'}}></Text>: 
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
                                    placeholder={this.state.placeholderState}
                                    //place holder for the search input
                                    resetValue={false}
                                    //reset textInput Value with true and false state
                                    underlineColorAndroid="transparent"
                                //To remove the underline from the android input
                                />
                            }


                        </View>
                        <View style={styles.dropDownContainer}>
                            {!this.state.hideShowCity ? <Text style={{width:'99%', height:1, color:'#000', backgroundColor:'#D9D9D9'}}></Text>:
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
                                    placeholder={this.state.placeholderCity}
                                    //place holder for the search input
                                    resetValue={false}
                                    //reset textInput Value with true and false state
                                    underlineColorAndroid="transparent"
                                //To remove the underline from the android input
                                />
                            }
                        </View>

                            <View style={{marginTop:10, marginBottom:60, alignSelf:'flex-start'}}>
                                <TouchableOpacity style={[styles.chooseFileBtn]} onPress={this.createProfile}>
                                    <Text style={{fontSize:15, color:'#fff'}}>Submit</Text>
                                </TouchableOpacity>
                            </View>
                    </View>


                </ScrollView>
            </KeyboardAvoidingView>
        )
    }

}

function mapStateToProps(state) {
    const { payload, isloadingComplete } = state.myProfielReducer;
    const { payloadCountry, isloadingStateCity } = state.getCountryReducer;
    const { payloadStateList, isloadingState } = state.getStateReducer;
    const { payloadCityList, isloadingCity } = state.getCityReducer;
    const { payloadUser, isloadingCompleteUser } = state.getUserDetailReducer;
    // console.log('state.getStateReducer', state.payloadCityList);
    console.log('state.getUserDetailReducer', state.getUserDetailReducer);

    return {
        payload: payload,
        isloadingComplete: isloadingComplete,
        payloadCountry: payloadCountry,
        isloadingStateCity: isloadingStateCity,
        payloadStateList: payloadStateList,
        isloadingState: isloadingState,
        payloadCityList: payloadCityList,
        isloadingCity: isloadingCity,
        payloadUser: payloadUser,
        isloadingCompleteUser: isloadingCompleteUser,

    }
}


export default connect(mapStateToProps, { submitUserDetail, dataStatus, getUserAllData, dataStatusUser, getCountryOnSearch, dataStatusCountry, getStateOnSearch, dataStateStatus, getCityOnSearch, dataStatusCity })(MyNewProfile);


const styles = StyleSheet.create({
    contentContainer: {
        // paddingVertical: 20,
        paddingBottom: 50,
        borderTopLeftRadius: 100,
        backgroundColor: '#FFFFFF',
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft: 15,
        paddingRight: 15,

    },
    profilePic: {
        height: 100,
        width: 100,
        paddingTop: 50,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    userInfo: {
        color: '#fff',
        alignSelf: 'center',
        fontWeight: 'bold',
    },
    dropDownContainer: {
        width: '100%',
        marginTop: 40,
    },
    chooseFileBtn: {
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 18,
        paddingRight: 18,
        height: 35,
        alignSelf: 'center',
        marginTop: 30,
    },
    editProfileBtn: {
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingHorizontal: 10,
        paddingVertical: 7,
        fontSize: 12,
        width: '30%',
        position: 'absolute',
        right: 0,
        marginTop: 20,
        alignItems: 'center',
    },
    feildValueOuter: {
        alignItems: 'flex-start',
        flex: 1,
    },
    feildValue: {
        fontSize: 18,
        color: '#C1C1C1',
        marginTop: 5,
    },
    lblCss: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    txtBoxCss: {
        marginTop: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: '#FAF7F6',
        padding: 12,
    },
    mailBtn: {
        width: Platform.OS === 'ios' ? 180 : 100,
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: Platform.OS === 'ios' ? 10 : 6,
        paddingBottom: Platform.OS === 'ios' ? 10 : 6,
        paddingLeft: 18,
        paddingRight: 18,
        marginLeft: Platform.OS === 'ios' ? 25 : 0,
        marginRight: Platform.OS === 'ios' ? 30 : 0,
        marginTop: Platform.OS === 'ios' ? 10 : 0,
        textAlign: 'center'
    },

})
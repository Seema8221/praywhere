import React from 'react';
import {View, StyleSheet, Text, ImageBackground, TouchableOpacity, Image, TextInput, ScrollView, KeyboardAvoidingView, AsyncStorage, Platform} from 'react-native';
import {Entypo, MaterialCommunityIcons} from '@expo/vector-icons';
import { Dropdown } from 'react-native-material-dropdown';
import { Divider } from 'react-native-elements';
import {submitUserDetail, dataStatus} from '../redux/actions/myProfile';
// import {getCountry, dataStatusCountry} from '../redux/actions/getCountry';
// import {getStateList, dataStateStatus} from '../redux/actions/getState';
// import {getCityList, dataStatusCity} from '../redux/actions/getCity';
import {getUserAllData, dataStatusUser} from '../redux/actions/getUserDetail';
import { getCountryOnSearch, dataStatusCountry } from '../redux/actions/getCountry';
import { getStateOnSearch, dataStateStatus } from '../redux/actions/getState';
import { getCityOnSearch, dataStatusCity } from '../redux/actions/getCity';
import SearchableDropdown from 'react-native-searchable-dropdown';
import {connect} from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import * as Permissions from 'expo-permissions';
import Dialog, { SlideAnimation, DialogContent } from 'react-native-popup-dialog';
import axios from 'axios';
const bodyFormData = new FormData();
const tokenCheck =  AsyncStorage.getItem('responseToken');
class Myprofile extends React.Component{
    state={
        edit:false,
        update:false,
        country:'',
        states:'',
        city:'',
        name:'',
        email:'',
        keyArray:'',
        image:null,
        Error:'',
        profileEdit:false,
        oldPwd:'',
        newPwd:'',
        emailError:'',
        profileToken:'',
    }
    
        
    componentDidMount(){
        this.props.getUserAllData();
        this.props.dataStatusUser();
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

        }
        callStateItem = (selectedStateValue) => {
            console.log('selectedStateValue', selectedStateValue.name);
            console.log('selectedStateId', selectedStateValue.id); 
            key1 = selectedStateValue.id;
            this.setState({
                states:selectedStateValue.name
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
                city:selectedCityValue.name
            })
        }

        //Country Data Event
        getCountryListEvent=(e, index, data)=>{
            console.log('e', e);
            console.log('index', index);
            console.log('dataValue', data[index].value);
            this.props.getStateList(data[index].id);
            this.props.dataStateStatus();
            this.setState({
                country:data[index].value
            })
        }
        getStateListEvent=(e, index, data)=>{
            console.log('eStates', e);
            console.log('indexStates', index);
            console.log('dataStates', data[index].value);
            this.props.getCityList(data[index].id);
            this.props.dataStatusCity();
            this.setState({
                states:data[index].value
            })
    
        }
        cityEvent=(e, index, data)=>{
            console.log('getCity', data[index].value);
            this.setState({
              city:data[index].value
            })
    
        }

    submitForm=()=>{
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
    //Profile Data Edit
    editEventTrueFalse=()=>{
        console.log('editEvent Clicked');
        this.setState({
            edit:true,        
        })
    }
    updateTrueFalse = ()=>{
        this.setState({
            update:true
        })

    }

    _pickImage = async () => {
        console.log("PickImage");
        const result = await ImagePicker.launchImageLibraryAsync({
            // mediaTypes: await ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            base64: true,
            aspect: [4, 3],
            quality: 0.7,
        });
    
        if (!result.cancelled) {
            this.setState({ image: result.uri });

           
            // bodyFormData.append('image',{
            //     uri: this.state.image,
            //     name: 'image',
            //     type: 'image/jpg'
            // });
            // let apiUrl = 'https://praywhere.up2mark.com/api/profilepicupdate';
           
            // console.log('Image', Image);
            // const profileToken =  await AsyncStorage.getItem('responseToken');
            // console.log('profileToken', profileToken);
            // var bearer = 'Bearer ' + profileToken;
            // fetch(apiUrl, {
               
            //     headers: {
            //         'Authorization': bearer,
            //         'Accept': 'application/json',
            //         'Content-Type': 'multipart/form-data',
            //     },
            //     method: 'POST',
            //     body: bodyFormData,
            // }).then(responseData => {
            //     console.log('responseData', responseData);
            //         console.log('res', responseData.json());
            //                     if (responseData.status === 201) {
            //                         console.log('Success', responseData.data.message);
            //                         alert(responseData.data.message)
            //                     }
            //                     else {
            //                         console.warn('Some Error Occured', responseData.data.message);
            //                         alert('Fail', responseData.data.message);
                                
            //                     }
                               
            //     })
            //     .catch(err => {
            //     console.error("error uploading images:", err.data.message);
            //     });
    
            
        }
        else{
            alert("Some Error while choose Image");
            
        }
    };

    _handleButtonPress = () => {
        CameraRoll.getPhotos({
            first: 20,
            assetType: 'Photos',
          })
          .then(r => {
            this.setState({ photos: r.edges });
          })
          .catch((err) => {
             //Error Loading Images
          });
        };



    getPermissionAsync = async () => {
       await Permissions.askAsync(Permissions.CAMERA);
       const {cancelled, uri} = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                base64: true,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.7,
            });
       if(!cancelled){

            this.setState({
                image:uri
            });
        }
    };

    //Reset Password
    resetPassword= async ()=>{
        const {oldPwd, newPwd} = this.state

        if(oldPwd == "")
        {
            this.setState({
                emailError:"Required"
            })
           
        }
        else if (newPwd == ""){
            this.setState({
                emailError:"Required"
            })
          
        }
     
        else{
            console.log('All Feilds Fill Up')
        }

        oldNewPwdObj={
            password:this.state.oldPwd,
            new_password:this.state.newPwd,
        }



        const profileToken =  await AsyncStorage.getItem('responseToken');
        console.log('profileToken', profileToken);
        await axios.post('https://praywhere.up2mark.com/api/updateprofile', oldNewPwdObj, { headers: { Authorization: 'Bearer ' + profileToken} }).then((response)=>{
            console.log('responsePic', response);
                 
                if(response.status === 200)
                {
                 
                    alert(response.data.message);
                }
                else{
                   
                    alert(response.data.message);
                }
        }).catch(function(error){
            if(error.response){
                console.log('error.response.data', error.response.data.message);
                alert(error.response.data.message);
                // console.log('error.response.status', error.response.status);
    
        }});



    }

   
    render=()=> {
        console.log('country', this.state.country);
        console.log('states', this.state.states);
        console.log('City', this.state.city);
        
        const {image} = this.state;
        // console.log('editRender', this.state.edit);
        // console.log('countryId', this.state.keyArray);
        console.log('image', image);

        console.log('OldPassword', this.state.oldPwd);
        console.log('New Password', this.state.newPwd);

        console.log('tokenCheck', tokenCheck);

        const {navigate} = this.props.navigation;
        const{payload, isloadingComplete} = this.props;
        const{payloadCountry, isloadingStateCity} = this.props;
        const {payloadStateList, isloadingState} = this.props;
        const {payloadCityList, isloadingCity} = this.props;
        const {payloadUser, isloadingCompleteUser} = this.props;
        console.log('payloadUser', payloadUser);
        // console.log('isloadingCompleteUser', isloadingCompleteUser);

        let profileData= [];
        if(isloadingComplete){
            profileData = payload.length <= 0 ? [] : payload.data.success
        }
        // console.log('profileData', profileData);

        //Getting Country List
        let payloadStateCityData = '';
        let countryListArr = [];
        let keyArray = [];
        if(isloadingStateCity){
            payloadStateCityData = payloadCountry.length <= 0 ? [] : payloadCountry.data.message
            payloadStateCityData.map((getCountryList)=>{
                countryListArr.push(getCountryList);
                //  console.log('countryListArr', countryListArr);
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
            // console.log('stateListArr', stateListArr);
            // console.log('stateListArr', stateListArr.length);
        }

        //Getting City List
        // console.log('payloadCityList', payloadCityList, isloadingCity);
        let payloadCityData = '';
        let cityListArr = [];
        if(isloadingCity){
            payloadCityData = payloadCityList.length <= 0 ? [] : payloadCityList.data.message
            // console.log('payloadCityData', payloadCityData);
            cityListArr=payloadCityData;
            // console.log('cityListArr', cityListArr);

        }  

        //Getting User Dat  
        let userDetailData = [];
        if(isloadingCompleteUser)     
        {
            userDetailData = payloadUser.length <= 0 ? [] : payloadUser.data.success

        }    
        console.log('userDetailData', userDetailData);     
        console.log('userDetailData.Name', userDetailData.name);  
        console.log('userDetailData.Email', userDetailData.email);  
        return (
            
                // <View>
                    <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column',justifyContent: 'center'}} behavior="padding" enabled   keyboardVerticalOffset={90}>
                        <ScrollView keyboardShouldPersistTaps="always" style={styles.contentContainer} >
                        <ImageBackground source={require('../../assets/Images/header.png')} style={{width:'100%', height:230, position:'relative', paddingTop:30, paddingBottom:30}}>

                            <View style={styles.container}>
                              
                                        {/* Create Profile */}

                                        {this.state.edit ?
                                                <View>
                                                         <Image source={{ uri: this.state.image }} style={styles.profilePic}/>
                                                         <Entypo name="camera" style={{fontSize:20, color:'#fff', position:'relative', right:-70, bottom:10, top:-20 }}  onPress={this._pickImage}/>
                                                        <TextInput
                                                            onChangeText={name => this.setState({ name })}
                                                            placeholder={'Enter Name'}
                                                            style={styles.txtBoxCss}
                                                    
                                                        />

                                                         <TextInput
                                                            onChangeText={email => this.setState({ email })}
                                                            placeholder={'Enter Email'}
                                                            style={styles.txtBoxCss}
                                                    
                                                        />
                                                </View> 
                                            :
                                                    <View>
                                                            <Image source={{ uri: userDetailData.image }} style={styles.profilePic}/>
                                                            <Text style={styles.userInfo}>{userDetailData.name}</Text>
                                                            <Text style={styles.userInfo}>{userDetailData.email}</Text>     
                                                            
                                                    </View>
                                        }


                                       

                                            {/* Create Profile End */}

                                        {
                                            this.state.update ? 
                                            <View style={{marginTop:10}}>
                                            <Text
                                            onPress={() => {
                                                this.setState({ visible: true });
                                            }}
                                            style={{backgroundColor:'#F26422', color:'#fff', paddingVertical:7, paddingHorizontal:10, textAlign:'center', fontSize:15}}
                                            >Change Password</Text>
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
                                                <Text style={{color: 'red', textAlign: 'left'}}>{this.state.emailError}</Text>
                                                <TextInput
                                                    placeholder={'Old Password'}
                                                    value={this.state.oldPwd}
                                                    onChangeText={oldPwd => this.setState({ oldPwd })}
                                                    style={{width: 200, height: 44, padding: 10, borderBottomColor: '#CBCBCB', borderBottomWidth: 1}}
                                                />

                                                  <TextInput
                                                        placeholder={'New Password'}
                                                        value={this.state.newPwd}
                                                        onChangeText={newPwd => this.setState({ newPwd })}
                                                        style={{width: 200, height: 44, padding: 10, borderBottomColor: '#CBCBCB', borderBottomWidth: 1, marginTop:20}}
                                                    />
                                                
                                            
                                            </DialogContent>
                                            <TouchableOpacity onPress={this.resetPassword} style={{marginBottom:20, paddingLeft:20, paddingRight:20}}>
                                                <Text style={[styles.mailBtn, {width:'100%', marginTop:0}]}>
                                                Reset
                                                </Text>
                                            </TouchableOpacity>
                                            </Dialog>
                                        </View>           
                                        : null
                                        }
                                    
                                {/* ))} */}

                            </View>
                        </ImageBackground>
                    
                        <View style={styles.container}>
                    
                            <View style={{width:'100%'}}>
                                <Text style={{color:'red', fontWeight:'bold'}}>{this.state.Error}</Text>

                                {userDetailData.email == null ?
                                         
                                         <TouchableOpacity style={styles.editProfileBtn} onPress={this.editEventTrueFalse}>
                                                 <Text style={{fontSize:12, color:'#fff'}}>Make Profile</Text>
                                         </TouchableOpacity>
                                          : 
                                         <TouchableOpacity style={styles.editProfileBtn} onPress={this.updateTrueFalse}>
                                             <Text style={{fontSize:13, color:'#fff'}}>Update Profile</Text>
                                         </TouchableOpacity>

                                }




                                { this.state.edit ? 
                                        // {/* <Dropdown
                                        //     label='Select Country'
                                        //     data={countryListArr}
                                        //     containerStyle={{width:'100%', height:150}}
                                        //     onChangeText={this.getCountryListEvent}
                                            
                                        // /> */}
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
                                    :
                                    <View>
                                        <View style={{flexDirection:'row', flex:1}}>

                                            <View style={{flex:1}}> 
                                                <Text style={styles.lblCss}>Country</Text>
                                            </View>
                                            <View style={styles.feildValueOuter}>
                                                <Text style={styles.feildValue}>{userDetailData.country}</Text>
                                            </View>
                                        
                                        </View>
                                        <View>
                                            <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%', marginTop:20}} />
                                        </View>
                                    </View>
                                
                                }


                            </View>
                            <View style={styles.dropDownContainer}>
                              
                                    {this.state.edit ?
                                
                                        // {/* // <Dropdown
                                        // //     label='Select State'
                                        // //     data={stateListArr}
                                        // //     containerStyle={{width:'100%', height:150}}
                                        // //     onChangeText={this.getStateListEvent}

                                        // // /> */}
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
                                                               
                                    :
                                    <View>
                                        <View style={{flexDirection:'row', flex:1}}>

                                            <View style={{flex:1}}> 
                                                <Text style={styles.lblCss}>State</Text>
                                            </View>
                                            <View style={styles.feildValueOuter}>
                                                <Text style={styles.feildValue}>{userDetailData.state}</Text>
                                            </View>
                                        
                                        </View>
                                        <View>
                                            <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%', marginTop:20}} />
                                        </View>
                                    </View>
                                
                                }
                            </View>
                            <View style={styles.dropDownContainer}>
                            {this.state.edit ? 
                                    // <Dropdown
                                    //     label='Select City'
                                    //     data={cityListArr}
                                    //     containerStyle={{width:'100%', height:50}}
                                    //     onChangeText={this.cityEvent}
                                    // />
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
                                    :
                                    <View>
                                        <View style={{flexDirection:'row', flex:1}}>

                                            <View style={{flex:1}}> 
                                                <Text style={styles.lblCss}>City</Text>
                                            </View>
                                            <View style={styles.feildValueOuter}>
                                                <Text style={styles.feildValue}>{userDetailData.city}</Text>
                                            </View>
                                        
                                        </View>
                                        <View>
                                            <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%', marginTop:20}} />
                                        </View>
                                    </View>
                                
                                }
                            </View>



                                   {/* Update Profile */}
                            <View style={styles.dropDownContainer}>
                            
                                {this.state.update ? 
                                      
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
                                    :
                                    <View>
                                        <View style={{flexDirection:'row', flex:1}}>

                                            <View style={{flex:1}}> 
                                                <Text style={styles.lblCss}>Country</Text>
                                            </View>
                                            <View style={styles.feildValueOuter}>
                                                <Text style={styles.feildValue}>{userDetailData.country}</Text>
                                            </View>
                                        
                                        </View>
                                        <View>
                                            <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%', marginTop:20}} />
                                        </View>
                                    </View>
                                
                                }
                            </View>

                            <View style={styles.dropDownContainer}>
                              
                              {this.state.update ?
                          
                                  // {/* // <Dropdown
                                  // //     label='Select State'
                                  // //     data={stateListArr}
                                  // //     containerStyle={{width:'100%', height:150}}
                                  // //     onChangeText={this.getStateListEvent}

                                  // // /> */}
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
                                                         
                                :
                                <View>
                                  <View style={{flexDirection:'row', flex:1}}>

                                      <View style={{flex:1}}> 
                                          <Text style={styles.lblCss}>State</Text>
                                      </View>
                                      <View style={styles.feildValueOuter}>
                                          <Text style={styles.feildValue}>{userDetailData.state}</Text>
                                      </View>
                                  
                                  </View>
                                  <View>
                                      <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%', marginTop:20}} />
                                  </View>
                              </View>
                }
                        </View>
                            <View style={{marginTop:10, marginBottom:60, alignSelf:'flex-start'}}>
                                <TouchableOpacity style={[styles.chooseFileBtn]} onPress={this.submitForm}>
                                    <Text style={{fontSize:15, color:'#fff'}}>Submit</Text>
                                </TouchableOpacity>
                            </View>
            

                    </View>
                    </ScrollView>
                    </KeyboardAvoidingView>          
                // </View>
        )
    }
}


function mapStateToProps(state){
    const {payload, isloadingComplete} = state.myProfielReducer;
    const {payloadCountry, isloadingStateCity} = state.getCountryReducer;
    const {payloadStateList, isloadingState} = state.getStateReducer;
    const{payloadCityList, isloadingCity} = state.getCityReducer;
    const {payloadUser, isloadingCompleteUser} =  state.getUserDetailReducer;
    // console.log('state.getStateReducer', state.payloadCityList);
    console.log('state.getUserDetailReducer', state.getUserDetailReducer);
 
    return{
        payload:payload,
        isloadingComplete:isloadingComplete,
        payloadCountry:payloadCountry,
        isloadingStateCity:isloadingStateCity,
        payloadStateList:payloadStateList,
        isloadingState:isloadingState,
        payloadCityList:payloadCityList,
        isloadingCity:isloadingCity,
        payloadUser:payloadUser,
        isloadingCompleteUser:isloadingCompleteUser,

    }
}
export default connect(mapStateToProps,{submitUserDetail, dataStatus, getUserAllData, dataStatusUser, getCountryOnSearch, dataStatusCountry, getStateOnSearch, dataStateStatus, getCityOnSearch, dataStatusCity})(Myprofile);

const styles = StyleSheet.create({
    contentContainer: {
        // paddingVertical: 20,
        paddingBottom:50,
        borderTopLeftRadius: 100,
        backgroundColor: '#FFFFFF',
      },
    container: {
        flex: 1,
       alignItems: 'center',
       justifyContent: 'center',
       paddingTop: 10,
       paddingLeft:15,
       paddingRight: 15,

   },
   profilePic:{
       height:100,
       width:100,
       paddingTop:50,
       borderRadius:100,
       justifyContent: 'center',
       alignItems: 'center',
       

   },
   userInfo:{
       color:'#fff',
       alignSelf:'center',
       fontWeight:'bold',
   },
   dropDownContainer:{
    width:'100%',
    marginTop:40,
   },
   chooseFileBtn:{
    borderRadius: 20,
    backgroundColor: '#F26422',
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 18,
    paddingRight: 18,
    height:35,
    alignSelf: 'center',
    marginTop:30,
  },
  editProfileBtn:{
    borderRadius: 20,
    backgroundColor: '#F26422',
    width:'100%',
    marginTop:10,
    marginBottom:20,
    paddingHorizontal:10,
    paddingVertical:7,
    fontSize:13,
    justifyContent: 'center',
    alignItems: 'center',

  },
  feildValueOuter:{
    alignItems: 'flex-start',
    flex:1,
  },
  feildValue:{
    fontSize:18,
    color:'#C1C1C1',
    marginTop:5,
  },
  lblCss:{
    fontSize:18,
    fontWeight:'bold',
  },
  txtBoxCss:{
    borderWidth:1,
    borderColor:'#fff',
    color:'#fff',
    marginTop:10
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

})
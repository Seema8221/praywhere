// import axios from '../tokenConf';
import axios from 'axios';
export const GETUSER_DATA_REQUEST = 'GETUSER_DATA_REQUEST';
export const GETUSER_DATA_LOADING = 'GETUSER_DATA_LOADING';
export const GETUSER_DATA_LOADED = 'GETUSER_DATA_LOADED';
import {AsyncStorage, Alert} from 'react-native';

//Get User Profile Data
export async function submitUserDetail(data){
    console.log('data', data);
    console.log('data.country', data.country);
    console.log('data.state', data.state);
    console.log('data.city', data.city);

    const bodyFormData = new FormData();
    bodyFormData.append('name', data.name);
    bodyFormData.append('email', data.email);
    bodyFormData.append('country', data.country);
    bodyFormData.append('state', data.state);
    bodyFormData.append('image', {
        uri:data.image,
        name:'image',
        type:'image/jpg'
    });
    bodyFormData.append('city', data.city);
    let apiUrl = 'https://praywhere.up2mark.com/api/profile';
    const token =  await AsyncStorage.getItem('responseToken');
    console.log('profileToken', token);
    var bearer = 'Bearer ' + token;

    fetch(apiUrl, {
           
        headers: {
            'Authorization': bearer,
            'Accept': 'application/json',
            'Content-Type': 'multipart/form-data',
        },
        method: 'POST',
        body: bodyFormData,
    }).then(responseData => {
        console.log('responseData', responseData);
            console.log('res', responseData.json());
                        if (responseData.status === 201) {
                            Alert.alert('Profile Created');
                            //  alert(responseData.message)
                        }
                        else {
                            console.warn('Some Error Occured');
                            Alert.alert('Some Error Occured');
                            
                            if(responseData.status == 401){
                                Alert.alert('unauthorized User');
                            }
                        }
                        // dispatch(setSubmitPrayerProp(bodyFormData));
                        // dispatch(dataStatus(SUBMIT_PRAYER_LOADED, true));
        })
        .catch(err => {
        console.error("error uploading images: ", err);
        Alert.alert(err);
    });


   
    // let  result ={status:false,'messageeeeeeeeeee':''};
    //     await axios.post('https://praywhere.up2mark.com/api/profile', data, { headers: { Authorization: 'Bearer ' + token} }).then((response)=>{

    //          console.log('Getting questions List', response);
           
    //         if(response.status === 201)
    //         {
    //             console.log('Status',response.data.status);
    //         }
    //         else{
    //             console.warn('Some Error Occured', response.status);
    //             result.status = false;
    //         }
    //         dispatch(setUserProfileProp(data)); 
    //         dispatch(dataStatus(GETUSER_DATA_LOADED, true)); 
            

    //     }).catch(function(error){
    //         if(error.response){
    //             // console.log('error.response.data', error.response.data);
    //             alert(error.response.data.message);
    //             // console.log('error.response.status', error.response.status);

    //         }});
    //         return result;

}

/*********** Setting Props ************/
function setUserProfileProp(data)
{
 
    return {
        type: GETUSER_DATA_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=GETUSER_DATA_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}
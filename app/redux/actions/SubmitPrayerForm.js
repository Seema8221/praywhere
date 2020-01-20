// import axios from '../tokenConf';
import axios from 'axios';
export const SUBMIT_PRAYER_REQUEST = 'SUBMIT_PRAYER_REQUEST';
export const SUBMIT_PRAYER_LOADING = 'SUBMIT_PRAYER_LOADING';
export const SUBMIT_PRAYER_LOADED = 'SUBMIT_PRAYER_LOADED';
export const SUBMIT_PRAYER_FAIL = 'SUBMIT_PRAYER_FAIL';
import { AsyncStorage, Alert, ActivityIndicator} from 'react-native';
import Loader from '../../components/Loader';
// function activity(){
//     return <ActivityIndicator/>;
// }
// var activityLoader = activity();
// console.log('activityLoader', activityLoader);

export async function submitPrayerPlaceForm(data) {
  
    console.log('dataFunction', data);

    console.log('dataEmail', data.email);
    console.log('data.country', data.country);
    console.log('data.State', data.state);
    console.log('data.City', data.city);
    console.log('data.Description', data.description);
    console.log('data.image', data.image);
    const bodyFormData = new FormData();
    bodyFormData.append('name', data.name);
    bodyFormData.append('email', data.email);
    bodyFormData.append('address', data.address);
    bodyFormData.append('subject', data.subject);
    bodyFormData.append('description', data.description);
    bodyFormData.append('country', data.country);
    bodyFormData.append('state', data.state);
    bodyFormData.append('city', data.city);
    bodyFormData.append('image',{
        uri: data.image,
        name: 'image',
        type: 'image/jpg'
    });
    bodyFormData.append('form', 'prayplace');
    let apiUrl = 'https://praywhere.up2mark.com/api/prayplace';
    const token = await AsyncStorage.getItem('responseToken');
    console.log('Submit Prayer Place', token);

    // return await function(dispatch) {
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
                                Alert.alert('Successfully Submitted');
                                // alert(responseData.message)
                            }
                            else {
                                console.warn('Some Error Occured');
                                alert(responseData.status);
                                alert('Submission Failed');
                            }
                            // dispatch(setSubmitPrayerProp(bodyFormData));
                            // dispatch(dataStatus(SUBMIT_PRAYER_LOADED, true));
            })
            .catch(err => {
            console.error("error uploading images: ", err);
            });


        //    await axios({
        //         url: 'https://praywhere.up2mark.com/api/prayplace',
        //         method: 'POST',
        //         bodyFormData,
        //         headers: {
        //             Accept: "application/json",
        //             "Content-Type": "multipart/form-data",
        //             Authorization: 'Bearer ' + token,

        //         }
        //     })
        //         .then((response) => {
        //             console.log('response', response);
        //             if (response.status === 201) {
        //                 // alert('Successfully Submitted');
        //                 alert('Api Response', response)
        //             }
        //             else {
        //                 console.warn('Some Error Occured');
        //                 alert(response.status);
        //                 result.status = false;
        //                 alert('Submission Failed');
        //             }

        //             dispatch(setSubmitPrayerProp(data));
        //             dispatch(dataStatus(SUBMIT_PRAYER_LOADED, true));
        //         }).catch(function (error) {
        //             if (error.response) {
        //                 alert(error.response.data.message);
        //                 console.log('error.response.status', error);

        //                 console.log('error.response.data', error.response);

        //             }

        //         })
    //  }
}


/*********** Setting Props ************/
function setSubmitPrayerProp(data) {

    return {
        type: SUBMIT_PRAYER_REQUEST,
        payload: data
    };

}

/******** Loading Status *********/
export function dataStatus(type = SUBMIT_PRAYER_LOADING, status = false) {
    console.log('isloadingCompleteActionnnnnnnnnnnnn', isloadingComplete)
    return {
        type: type,
        isloadingComplete: status
    };

}
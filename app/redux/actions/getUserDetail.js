import axios from 'axios';
export const GET_USER_DETAIL_REQUEST = 'GET_USER_DETAIL_REQUEST';
export const GET_USER_DETAIL_LOADING = 'GET_USER_DETAIL_LOADING';
export const GET_USER_DETAIL_LOADED = 'GET_USER_DETAIL_LOADED';
import {AsyncStorage, Alert} from 'react-native';


export function getUserAllData(){
   
  
    // let  result;
    return async function(dispatch) {
        const USER_TOKEN = await AsyncStorage.getItem('responseToken');
        console.log('USER_TOKEN', USER_TOKEN);
        const AuthStr = 'Bearer '.concat(USER_TOKEN); 
       axios.get('https://praywhere.up2mark.com/api/user', { headers: { Authorization: AuthStr } })
        .then((response)=>{

            console.log('responseeeeeeeeeeeeeeeee', response);
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                // result.status = false;
            }
            dispatch(getUserDataProps(response)); 
            dispatch(dataStatusUser(GET_USER_DETAIL_LOADED, true)); 
            

        }).catch(function(error){
            if(error.response){
                console.log('error.response.data', error.response.data);
                // alert(error.response.data.message);
                 console.log('error.response.statusssssssssssssssssssssssss', error.response.status);

            }});
            // return result;
    }
     
}

/*********** Setting Props ************/
function getUserDataProps(data)
{
 
    return {
        type: GET_USER_DETAIL_REQUEST,
        payloadUser: data
      };

}

/******** Loading Status *********/
export function dataStatusUser(type=GET_USER_DETAIL_LOADING,status=false)
{
    return {
        type:type,
        isloadingCompleteUser:status 
      };

}


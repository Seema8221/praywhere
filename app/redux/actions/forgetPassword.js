import axios from 'axios';
import {Alert} from 'react-native';
export const FORGET_REQUEST = '';
export const FORGET_LOADING = '';
export const FORGET_LOADED = '';



export async function forgetPasswordService(data){
    console.log('data', data);
    let  result ={status:false,'message':''};
    await axios.post('https://praywhere.up2mark.com/api/password/create', data).then((response)=>{
        
        console.log('response', response);
        if(response.status === 200){
            console.log('Successfully Email Send');
            Alert.alert('Email Send');
            
        }
        else{
            console.log('Email Not Send');
            Alert.alert(response.message);

        }
        dispatch(setForgetProps(data));
        dispatch(dataStatusForget(FORGET_LOADED, true));
    }).catch(function(error){
        console.log('error', error);
        Alert.alert(error);

    });
    return result;
}

/****Setting Props*****/
export function setForgetProps(data){
    return{
        type:FORGET_REQUEST,
        payload:data
    }

}

/****Setting Status*******/

export function dataStatusForget(type= FORGET_LOADING, status=false){
   return{

        type:type,
        isLoadingComplete:status
   }


}
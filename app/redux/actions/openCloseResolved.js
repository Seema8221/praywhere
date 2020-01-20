import axios from 'axios';
export const OPEN_CLOSE_REQUEST = 'OPEN_CLOSE_REQUEST';
export const OPEN_CLOSE_LOADING = 'OPEN_CLOSE_LOADING';
export const OPEN_CLOSE_LOADED = 'OPEN_CLOSE_LOADED';
import {Alert} from 'react-native';


export function openCloseDataGet(data){
   return function(dispatch){
        axios.get('https://praywhere.up2mark.com/api/questionstatus?status='+ data).then((response)=>{
            console.log('data', data);
            console.log('response', response);
            if(response.status === 200){
                // Alert.alert(response.data.message.status);
                console.log('response.data.message.status', response.data.message.status);
                console.log('Data get');

            }
            else{
                Alert.alert(response.status);
                console.log('Not Get Data');
            }
            dispatch(openCloseProps(response));
            dispatch(dataStatus(OPEN_CLOSE_LOADED, true));
        }).catch(function(error){
            if(error.response){
                Alert.alert(erroe.response);
            }

        })
    }
}

//Setting Props
function openCloseProps(data){
    return{
        type: OPEN_CLOSE_REQUEST,
        payloadOpenClose:data

    }
}

//Manage States
export function dataStats(type=OPEN_CLOSE_LOADING, status=false){
    return{
        type:type,
        isLoading:status
    }

}
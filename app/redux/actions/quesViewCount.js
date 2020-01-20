import axios from 'axios';
export const QUES_VIEW_REQUEST = 'QUES_VIEW_REQUEST';
export const QUES_VIEW_LOADING = 'QUES_VIEW_LOADING';
export const QUES_VIEW_LOADED = 'QUES_VIEW_LOADED';
import {AsyncStorage, Alert} from 'react-native';


export function quesViewCount(){
    // let  result;
    return async function(dispatch) {
        const USER_TOKEN = await AsyncStorage.getItem('responseToken');
        console.log('USER_TOKEN', USER_TOKEN);
        const AuthStr = 'Bearer '.concat(USER_TOKEN); 
       axios.get('https://praywhere.up2mark.com/api/questionview', { headers: { Authorization: AuthStr } })
        .then((response)=>{

            console.log('quesViewCount', response);
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                // result.status = false;
            }
            dispatch(quesViewCountProps(response)); 
            dispatch(dataStatusViewCount(QUES_VIEW_LOADED, true)); 
            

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
function quesViewCountProps(data)
{
 
    return {
        type: QUES_VIEW_REQUEST,
        payloadViewCount: data
      };

}

/******** Loading Status *********/
export function dataStatusViewCount(type=QUES_VIEW_LOADING,status=false)
{
    return {
        type:type,
        isloadingCompleteViewCount:status 
      };

}


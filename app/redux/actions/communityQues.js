export const COMMUNITY_QUESTION_REQUEST = ' COMMUNITY_QUESTION_REQUEST';
export const COMMUNITY_QUESTION_LOADING = 'COMMUNITY_QUESTION_LOADING';
export const COMMUNITY_QUESTION_LOADED = 'COMMUNITY_QUESTION_LOADED';
import {AsyncStorage} from 'react-native';
import axios from 'axios';
import { Alert} from 'react-native';  

const USER_TOKEN =  AsyncStorage.getItem('responseToken');
console.log('NewTokenDisplay', AsyncStorage.getItem('responseToken'));
const AuthStr = 'Bearer '.concat(USER_TOKEN); 




//Community Question List
// export function communityQuestionGet(data){

//     return function(dispatch) {
//         // axios.defaults.headers.common['Authorization'] = _retrieveData();
//        axios.get('https://praywhere.up2mark.com/api/questionstatus?status=' + data)
//         .then((response)=>{
                
//              console.log('Getting All Question List', response);
//             dispatch(setCommunityProp(response)); 
//             dispatch(communityQuesStatus(COMMUNITY_QUESTION_LOADED, true)); 
//             if(response.status === 200)
//             {
//                 console.log('Status',response.data.status);
//             }
//             else{
//                 alert('Some Error Occured', response.status);
//                 result.status = false;
//             }
        
            

//         }).catch(function(error){
//             if(error.response){
//                 // console.log('error.response.data', error.response.data);
//                 alert(error.response.data.message);
//                 // console.log('error.response.status', error.response.status);

//             }});
//             return result;
//     }
// }


// const data = 'all';
//Community Question List on Skip Number
export function communityQuestionSkipNumber(data, num){
    console.log('num', num);
    console.log('statusCommunity', data);

    return function(dispatch) {
        // axios.defaults.headers.common['Authorization'] = _retrieveData();
       axios.get('https://praywhere.up2mark.com/api/questionstatus?status='+data+'&skip=' + num)
        .then((response)=>{
                
             console.log('Getting Skip Question List', response);
            dispatch(setCommunityProp(response)); 
            dispatch(communityQuesStatus(COMMUNITY_QUESTION_LOADED, true)); 
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                alert('Some Error Occured', response.status);
                result.status = false;
            }
        
            

        }).catch(function(error){
            if(error.response){
                // console.log('error.response.data', error.response.data);
                alert(error.response.data.message);
                // console.log('error.response.status', error.response.status);

            }});
            return result;
    }
}






/*********** Setting Props ************/
function setCommunityProp(data)
{
 
    return {
        type: COMMUNITY_QUESTION_REQUEST,
        payloadCommunity: data
      };

}

/******** Loading Status *********/
export function communityQuesStatus(type=COMMUNITY_QUESTION_LOADING,status=false)
{
    return {
        type:type,
        isloadingCommunity:status 
      };

}
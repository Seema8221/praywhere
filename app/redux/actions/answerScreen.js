// import axios from '../tokenConf';
import axios from 'axios';
export const ANSWER_VIEW_REQUEST = 'ANSWER_VIEW_REQUEST';
export const ANSWER_VIEW_LOADING = 'ANSWER_VIEW_LOADING';
export const ANSWER_VIEW_LOADED = 'ANSWER_VIEW_LOADED';
import {AsyncStorage} from 'react-native';
//Featured Detail Places List

export function getAnswerDisplay(id){
    console.log('getAnswerId', id);

    let  result;
    return async function(dispatch) {
        const USER_TOKEN = await AsyncStorage.getItem('responseToken');
        console.log('Display Answer Screen Token', USER_TOKEN);
        const AuthStr = 'Bearer '.concat(USER_TOKEN); 
        console.log('getAnswerIdINnnnnnnnnnn', id);
         axios.get('https://praywhere.up2mark.com/api/allanswers?ask_question_id=' + id).then((response)=>{

             console.log('Getting Question Answer Id', id);
            console.log('responseeeeeeeeeeeeeeeee', response);
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                result.status = false;
            }
            dispatch(setAnswerProp(response)); 
            dispatch(dataStatusAnsDislay(ANSWER_VIEW_LOADED, true)); 
            

        }).catch(function(error){
            if(error.response){
                console.log('error.response.data', error.response.data);
                // alert(error.response.data.message);
                 console.log('error.response.statusssssssssssssssssssssssss', error.response.status);

            }});
            return result;
     }

}




/*********** Setting Props ************/
function setAnswerProp(data)
{
 console.log('answerPropData', data);
    return {
        type: ANSWER_VIEW_REQUEST,
        payloadAllAnswer: data
      };

}

/******** Loading Status *********/
export function dataStatusAnsDislay(type=ANSWER_VIEW_LOADING,status=false)
{
    return {
        type:type,
        isloadingAllAnswers:status 
      };

}
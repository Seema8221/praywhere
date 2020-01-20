export const HOMESCREEN_QUESTION_REQUEST = 'HOMESCREEN_QUESTION_REQUEST';
export const HOMESCREEN_QUESTION_LOADING = 'HOMESCREEN_QUESTION_LOADING';
export const HOMESCREEN_QUESTION_LOADED = 'HOMESCREEN_QUESTION_LOADED';
export const HOMESCREEN_FAILED_LOAD  = 'HOMESCREEN_FAILED_LOAD';
import {AsyncStorage} from 'react-native';
import axios from 'axios';
import { Alert} from 'react-native';  


const USER_TOKEN =  AsyncStorage.getItem('responseToken');
console.log('NewTokenDisplay', AsyncStorage.getItem('responseToken'));
const AuthStr = 'Bearer '.concat(USER_TOKEN); 

//Home Question Actions
export function homeDataQuestionGet(){
 
    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
        // axios.defaults.headers.common['Authorization'] = _retrieveData();
       axios.get('https://praywhere.up2mark.com/api/questionview', { headers: { Authorization: AuthStr } })
        .then((response)=>{
                
             console.log('Getting questions List', response);
            dispatch(setHomeProp(response)); 
            dispatch(dataStatus(HOMESCREEN_QUESTION_LOADED, true)); 
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.status);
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



//Home Question Detail Action
export function homeDataQuestionDetail(id){
    console.log('id', id);
    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/questiondetails?ques_id=' + id,
         ).then((response)=>{

            // console.log('Getting dataaaaaaaaaaaaaaa', response);
         
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                result.status = false;
            }
            dispatch(setHomeProp(response)); 
            dispatch(dataStatus(HOMESCREEN_QUESTION_LOADED, true)); 
            

        }).catch(function(error){
            if(error.response){
                // console.log('error.response.data', error.response.data);
                alert(error.response.data.message);
                // console.log('error.response.status', error.response.status);

            }});
            return result;
    }
}



//Submit Answer
export async function submitAnswer(data){
    const token =  await AsyncStorage.getItem('responseToken');
    console.log('submitAnswerToken', token);
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/answer', data,  { headers: { Authorization: 'Bearer ' + token} }).then((response)=>{
        // console.log('response', response);
        console.log('response.statusssssssssss', response.status);
       
        if(response.status === 201)
        {
            Alert.alert(response.data.message);
        }
        else{
            console.warn('Some Error Occured');
            result.status = false;
            Alert.alert(response.data.message);
        }
        dispatch(setHomeProp(data)); 
        dispatch(dataStatus(HOMESCREEN_QUESTION_LOADED, true)); 
        

    }).catch(function(error){
        if(error.response){
            console.log('error.response.data', error.response.data);
            Alert.alert(error.response.data.message);
            console.log('error.response.status', error.response.status);

        }});
        return result;
}

//Home Question Get For Browse Screen
export function QuestionGetBrowseScreen(num){
 console.log('num', num);
    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
        // axios.defaults.headers.common['Authorization'] = _retrieveData();
       axios.get('https://praywhere.up2mark.com/api/questionview?skip=' + num)
        .then((response)=>{
                
             console.log('Getting Browse questions List', response);
            dispatch(setHomeProp(response)); 
            dispatch(dataStatus(HOMESCREEN_QUESTION_LOADED, true)); 
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.status);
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
function setHomeProp(data)
{
 
    return {
        type: HOMESCREEN_QUESTION_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=HOMESCREEN_QUESTION_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}
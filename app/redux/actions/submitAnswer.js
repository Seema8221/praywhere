// import axios from '../tokenConf';
import axios from 'axios';
export const SUBMITANSWER_MY_REQUEST = 'SUBMITANSWER_MY_REQUEST';
export const SUBMITANSWER_LOADING = 'SUBMITANSWER_LOADING';
export const SUBMITANSWER_LOADED = 'SUBMITANSWER_LOADED';
import {AsyncStorage} from 'react-native';



const USER_TOKEN =  AsyncStorage.getItem('responseToken');
console.log('NewTokenSubmit', AsyncStorage.getItem('responseToken'));
const AuthStr = 'Bearer '.concat(USER_TOKEN); 


export async function submitAnswer(data){
    const submitAnswerToken =  await AsyncStorage.getItem('responseToken');
    console.log('submitAnswerToken', submitAnswerToken);
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/answer', data, { headers: { Authorization: 'Bearer ' + submitAnswerToken} }).then((response)=>{
        // const { navigate } = this.props.navigation;
        console.log('response', response);
        console.log('response.statusssssssssss', response.status);
       
        if(response.status === 201)
        {
            console.log("I am in 201 condition");
            console.warn('Registeration Completed');
            alert('Successfully Registerd');

            navigate('Login'); 
        }
        else{
            console.warn('Some Error Occured');
            result.status = false;
            alert('Register Failed');
        }
        dispatch(setSubmitAnsProp(data)); 
        dispatch(dataStatus(SUBMITANSWER_LOADED, true)); 
        

    }).catch(function(error){
        if(error.response){
            console.log('error.response.data', error.response.data);
            alert(error.response.data.message);
            console.log('error.response.status', error.response.status);

        }});
        return result;
}



/*********** Setting Props ************/
function setSubmitAnsProp(data)
{
 
    return {
        type: SUBMITANSWER_MY_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=SUBMITANSWER_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}
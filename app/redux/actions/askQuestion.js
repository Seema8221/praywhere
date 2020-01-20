// import axios from '../tokenConf';
import axios from 'axios';
export const ASK_QUESTION_REQUEST = 'ASK_QUESTION_REQUEST';
export const ASK_QUESTION_LOADING = 'ASK_QUESTION_LOADING';
export const ASK_QUESTION_LOADED = 'ASK_QUESTION_LOADED';
import {AsyncStorage, Alert} from 'react-native';

export async function askQuestionDataSubmit(data){
    const token =  await AsyncStorage.getItem('responseToken');
   
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/askquestion', data, { headers: { Authorization: 'Bearer ' + token} }).then((response)=>{
        console.log('response', response);
        console.log('response.statusssssssssss', response.status);
       
        if(response.status === 201)
        {
            console.log("I am in 201 condition");
            Alert.alert("Successfully Submitted");
        
        }
        else{

            result.status = false;
            Alert.alert("Failed");
        }
        dispatch(setAskQuestionProp(data)); 
        dispatch(dataStatus(ASK_QUESTION_LOADED, true)); 
        

    }).catch(function(error){
        if(error.response){
          
            
            console.log('error.response.status', error.response.status);
            if(error.response.status== 401)
            {
                Alert.alert(error.response.data.message);
            }
            else{
                Alert.alert("Getting Some error");

            }

        }});
        return result;
}



/*********** Setting Props ************/
function setAskQuestionProp(data)
{
 
    return {
        type: ASK_QUESTION_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=ASK_QUESTION_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}
// import axios from '../tokenConf';
import axios from 'axios';
export const VOTING_REQUEST = 'VOTING_REQUEST';
export const VOTING_LOADING = 'VOTING_LOADING';
export const VOTING_LOADED = 'VOTING_LOADED';
import {AsyncStorage, Alert} from 'react-native';

export async function votingDataSubmit(data){
    console.log('votingques_id', data.question_id);
    console.log('voteques_ansId', data.answer_id);
    console.log('form', data.form);
   

    const token =  await AsyncStorage.getItem('responseToken');
    console.log('tokenVoting', token);
   
    let  result ={status:false,'messageeeeeeeeeee':''};
    await axios.post('https://praywhere.up2mark.com/api/votequestions?question_id='+ data.question_id + '&answer_id=' + data.answer_id + '&form=' + data.form, { headers: { Authorization: 'Bearer ' + token} }).then((response)=>{
        console.log('VotingResponse', response);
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
        dispatch(votingDataProp(data)); 
        dispatch(votingDataStatus(VOTING_LOADED, true)); 
        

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
function votingDataProp(data)
{
 
    return {
        type: VOTING_REQUEST,
        payloadVoting: data
      };

}

/******** Loading Status *********/
export function votingDataStatus(type=VOTING_LOADING,status=false)
{
    return {
        type:type,
        isloadingVoting:status 
      };

}